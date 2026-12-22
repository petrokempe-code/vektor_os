/** Calculates funnel performance from observed counts and spend. */
export function calculateCampaignMetrics({ spend, impressions, clicks, conversions, revenue }) {
  const values = { spend, impressions, clicks, conversions, revenue };
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isFinite(value) || value < 0) throw new RangeError(name + " must be non-negative");
  }
  if (clicks > impressions || conversions > clicks) throw new RangeError("funnel counts must satisfy conversions <= clicks <= impressions");
  return {
    clickThroughRate: impressions ? Number((clicks / impressions * 100).toFixed(2)) : 0,
    conversionRate: clicks ? Number((conversions / clicks * 100).toFixed(2)) : 0,
    costPerAcquisition: conversions ? Number((spend / conversions).toFixed(2)) : null,
    returnOnAdSpend: spend ? Number((revenue / spend).toFixed(2)) : null,
    netCampaignReturn: Number((revenue - spend).toFixed(2))
  };
}
