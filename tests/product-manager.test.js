import test from "node:test";
import assert from "node:assert/strict";
import { rankBacklog } from "../src/lib/product-manager.js";

test("rankBacklog applies ICE score and sorts highest priority first", () => {
  const ranked = rankBacklog([
    { id: "a", title: "Small improvement", impact: 3, confidence: 8, effort: 2, status: "todo" },
    { id: "b", title: "Core onboarding", impact: 9, confidence: 8, effort: 3, status: "todo" },
    { id: "c", title: "Analytics polish", impact: 5, confidence: 6, effort: 3, status: "done" }
  ]);
  assert.deepEqual(ranked.map((item) => item.id), ["b", "a", "c"]);
  assert.equal(ranked[0].score, 24);
  assert.equal(ranked[1].score, 12);
});

test("rankBacklog rejects invalid ICE inputs instead of hiding bad data", () => {
  assert.throws(() => rankBacklog([
    { id: "bad", title: "Invalid", impact: 5, confidence: 8, effort: 0, status: "todo" }
  ]), /effort must be greater than zero/i);
});

test("rankBacklog returns an empty list for an empty backlog", () => {
  assert.deepEqual(rankBacklog([]), []);
});
