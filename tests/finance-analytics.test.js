import test from "node:test";
import assert from "node:assert/strict";
import { calculateFinancialSnapshot } from "../src/lib/finance-analytics.js";

test("calculates net result, margin and cash runway", () => {
  assert.deepEqual(calculateFinancialSnapshot({ revenue: 1000, variableCosts: 300, fixedCosts: 200, cashBalance: 1200, monthlyBurn: 400 }), { totalCosts: 500, netResult: 500, grossMargin: 70, runwayMonths: 3, breakEvenRevenue: 500 });
});
test("does not invent runway when there is no monthly burn", () => {
  assert.equal(calculateFinancialSnapshot({ revenue: 0, variableCosts: 0, fixedCosts: 0, cashBalance: 100, monthlyBurn: 0 }).runwayMonths, null);
});
