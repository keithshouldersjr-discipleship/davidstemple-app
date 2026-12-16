import { createHmac, timingSafeEqual } from "node:crypto";

export function issueSurveyToken(id: string, secret: string, now = Date.now()) {
  const issued = String(now);
  return `${issued}.${createHmac("sha256", secret).update(`${id}.${issued}`).digest("hex")}`;
}

export function verifySurveyToken(id: string, token: unknown, secret: string, now = Date.now()) {
  if (typeof token !== "string" || !/^\d{13}\.[a-f0-9]{64}$/.test(token)) return false;
  const issued = Number(token.split(".")[0]);
  if (now - issued < 3000 || now - issued > 24 * 60 * 60 * 1000) return false;
  const expected = issueSurveyToken(id, secret, issued);
  return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

export function sameOrigin(request: Request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}
