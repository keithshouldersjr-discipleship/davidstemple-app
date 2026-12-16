import { NextResponse } from "next/server";
import { issueSurveyToken, sameOrigin } from "@/lib/survey-security";
export const runtime = "nodejs";
export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ message: "Please open the survey on our website." }, { status: 403 });
  const secret = process.env.CHURCH_SURVEY_WEBHOOK_SECRET;
  if (!secret || !process.env.CHURCH_SURVEY_WEBHOOK_URL) return NextResponse.json({ message: "The survey is temporarily unavailable. Please try again later." }, { status: 503 });
  const body = await request.text();
  if (body.length > 200) return NextResponse.json({}, { status: 413 });
  let data: { submissionId?: unknown };
  try {
    data = JSON.parse(body || "{}") as { submissionId?: unknown };
  } catch {
    return NextResponse.json({}, { status: 400 });
  }
  if (typeof data.submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.submissionId)) return NextResponse.json({}, { status: 400 });
  return NextResponse.json({ token: issueSurveyToken(data.submissionId, secret) }, { headers: { "Cache-Control": "no-store" } });
}
