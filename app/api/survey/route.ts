import { NextResponse } from "next/server";
import { safeSpreadsheetText, validateSurvey } from "@/lib/church-survey";
import { sameOrigin, verifySurveyToken } from "@/lib/survey-security";
export const runtime = "nodejs";
export const maxDuration = 30;
const reply = (message: string, status: number) => NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply("Please open the survey on our website.", 403);
  const secret = process.env.CHURCH_SURVEY_WEBHOOK_SECRET;
  const url = process.env.CHURCH_SURVEY_WEBHOOK_URL;
  if (!secret || !url) return reply("The survey is temporarily unavailable. Please try again later.", 503);
  if (Number(request.headers.get("content-length")) > 24000) return reply("Your response is too long.", 413);
  let data;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > 24000) return reply("Your response is too long.", 413);
    data = JSON.parse(raw);
  } catch { return reply("Please check your response and try again.", 400); }
  const submission = validateSurvey(data);
  if (!submission || data.website !== "") return reply("Please answer all four ratings and check your response.", 400);
  if (!verifySurveyToken(submission.submissionId, data.token, secret)) return reply("Please wait a few seconds and try again, or refresh this page if it has been open since yesterday.", 400);
  try {
    const response = await fetch(url, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...submission, highlight: safeSpreadsheetText(submission.highlight), feedback: safeSpreadsheetText(submission.feedback), secret }),
      cache: "no-store", signal: AbortSignal.timeout(25000),
    });
    const result = await response.json() as { ok?: boolean; submissionId?: string; limited?: boolean };
    if (result.limited) return reply("We are receiving many responses. Please wait a minute and try again.", 429);
    if (!response.ok || result.ok !== true || result.submissionId !== submission.submissionId) throw new Error("Storage did not confirm persistence");
    return NextResponse.json({ ok: true, submissionId: submission.submissionId }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Church survey storage did not confirm persistence.");
    return reply("We couldn't confirm your response was saved. Please try again. Your answers are still here.", 502);
  }
}
