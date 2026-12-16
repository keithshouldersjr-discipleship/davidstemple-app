export const surveyQuestions = [
  { question: "How much have you grown in your relationship with God this year?", low: "Very little", high: "A great deal" },
  { question: "How confident do you feel reading and understanding the Bible?", low: "Not confident", high: "Very confident" },
  { question: "How connected do you feel to our church family?", low: "Not connected", high: "Very connected" },
  { question: "How well do you feel supported and cared for by our church?", low: "Not supported", high: "Very supported" },
] as const;

export const growthPriorities = [
  "Understanding the Bible", "Prayer and spiritual growth", "Building Christian friendships",
  "Serving in ministry", "Family and marriage", "Leadership development", "Navigating life's challenges",
] as const;

export type SurveySubmission = {
  submissionId: string;
  ratings: number[];
  priorities: string[];
  highlight: string;
  feedback: string;
};

export function validateSurvey(value: unknown): SurveySubmission | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  if (typeof data.submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.submissionId)) return null;
  if (!Array.isArray(data.ratings) || data.ratings.length !== surveyQuestions.length || !data.ratings.every(n => typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 5)) return null;
  if (!Array.isArray(data.priorities) || data.priorities.length > 7 || !data.priorities.every(p => typeof p === "string" && (growthPriorities as readonly string[]).includes(p)) || new Set(data.priorities).size !== data.priorities.length) return null;
  if (typeof data.highlight !== "string" || data.highlight.length > 2000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(data.highlight)) return null;
  if (typeof data.feedback !== "string" || data.feedback.length > 5000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(data.feedback)) return null;
  return { submissionId: data.submissionId, ratings: data.ratings, priorities: data.priorities, highlight: data.highlight.trim(), feedback: data.feedback.trim() };
}

export function safeSpreadsheetText(value: string) {
  return /^[\s\uFEFF]*[=+\-@]/u.test(value) ? `'${value}` : value;
}
