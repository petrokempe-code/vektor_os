import test from "node:test";
import assert from "node:assert/strict";
import { calculateUnitEconomics, evaluateValidation } from "../src/lib/business-builder.js";

test("calculates contribution and break-even units", () => {
  assert.deepEqual(calculateUnitEconomics({ price: 20, variableCost: 5, fixedCosts: 300 }), { contribution: 15, contributionMargin: 75, breakEvenUnits: 20, breakEvenRevenue: 400 });
});
test("requires evidence across all validation gates", () => {
  assert.equal(evaluateValidation({ interviews: 10, qualifiedLeads: 5, paidPreorders: 1 }).passed, true);
  assert.equal(evaluateValidation({ interviews: 10, qualifiedLeads: 5, paidPreorders: 0 }).passed, false);
});
