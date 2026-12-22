/**
 * Scores manually researched market opportunities; this module does not fetch live market data.
 * All inputs use a 1–10 scale. Competition is reverse-scored (less competition is better).
 */
export function scoreOpportunity(input) {
  const fields = ["demand", "competition", "margin", "strategicFit", "evidence"];
  for (const field of fields) {
    if (!Number.isFinite(input?.[field]) || input[field] < 1 || input[field] > 10) {
      throw new RangeError(field + " must be between 1 and 10");
    }
  }
  const score = (input.demand * 0.30) + ((11 - input.competition) * 0.20) +
    (input.margin * 0.20) + (input.strategicFit * 0.15) + (input.evidence * 0.15);
  return { score: Number(score.toFixed(2)), rating: score >= 7.5 ? "strong" : score >= 5 ? "review" : "weak" };
}
