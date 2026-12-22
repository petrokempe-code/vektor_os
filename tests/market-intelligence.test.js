import test from "node:test";
import assert from "node:assert/strict";
import { scoreOpportunity } from "../src/lib/market-intelligence.js";

test("scores a researched opportunity and labels strong evidence", () => {
  assert.deepEqual(scoreOpportunity({ demand: 9, competition: 2, margin: 8, strategicFit: 8, evidence: 9 }), { score: 8.65, rating: "strong" });
});
test("rejects scores outside the defined scale", () => {
  assert.throws(() => scoreOpportunity({ demand: 11, competition: 2, margin: 8, strategicFit: 8, evidence: 9 }), /between 1 and 10/);
});
