/**
 * Product backlog prioritization using ICE (Impact × Confidence ÷ Effort).
 * Impact and confidence are expected on a 1–10 scale; effort must be positive.
 *
 * @typedef {{id:string, title:string, impact:number, confidence:number, effort:number, status:"todo"|"doing"|"done"}} BacklogItem
 */

/**
 * @param {BacklogItem[]} items
 * @returns {(BacklogItem & {score:number})[]}
 */
export function rankBacklog(items) {
  if (!Array.isArray(items)) throw new TypeError("backlog must be an array");
  return items.map((item) => {
    if (!Number.isFinite(item.impact) || item.impact < 1 || item.impact > 10) {
      throw new RangeError("impact must be between 1 and 10");
    }
    if (!Number.isFinite(item.confidence) || item.confidence < 1 || item.confidence > 10) {
      throw new RangeError("confidence must be between 1 and 10");
    }
    if (!Number.isFinite(item.effort) || item.effort <= 0) {
      throw new RangeError("effort must be greater than zero");
    }
    return { ...item, score: Number(((item.impact * item.confidence) / item.effort).toFixed(2)) };
  }).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}
