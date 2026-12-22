import test from "node:test";
import assert from "node:assert/strict";
import { calculateCampaignMetrics } from "../src/lib/marketing-engine.js";

test("calculates campaign funnel metrics", () => {
  assert.deepEqual(calculateCampaignMetrics({ spend: 100, impressions: 1000, clicks: 100, conversions: 10, revenue: 250 }), { clickThroughRate: 10, conversionRate: 10, costPerAcquisition: 10, returnOnAdSpend: 2.5, netCampaignReturn: 150 });
});
test("returns null for undefined unit economics when denominator is zero", () => {
  const result = calculateCampaignMetrics({ spend: 0, impressions: 0, clicks: 0, conversions: 0, revenue: 0 });
  assert.equal(result.costPerAcquisition, null);
  assert.equal(result.returnOnAdSpend, null);
});
