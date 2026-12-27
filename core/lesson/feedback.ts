/**
 * Feedback written for a correct pick often opens with praise ("Right. That's the only way...").
 * When a student picked wrong, we still show that text under "Best answer:", and the praise then
 * reads as if they got it right. This trims the opening praise word so the explanation stands alone.
 */
const PRAISE = /^(?:that's right|that is right|spot on|right|yes|yep|yup|correct|exactly|nice|good|great|perfect)\s*[.!,:]+\s*/i;

export function withoutPraise(feedback: string): string {
  const trimmed = feedback.replace(PRAISE, "");
  if (trimmed === feedback || trimmed.length === 0) return feedback;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}
