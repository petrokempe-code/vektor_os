import test from "node:test";
import assert from "node:assert/strict";
import { validateTaskInput } from "../src/lib/validation.js";

const valid = { productId: "product-1", title: "Markt testen", impact: 8, confidence: 7, effort: 2 };

test("accepts valid task input and applies safe defaults", () => {
  assert.deepEqual(validateTaskInput(valid), { ok: true, data: { ...valid, description: "", status: "todo" } });
});
test("rejects out-of-range ICE fields and empty identifiers", () => {
  const result = validateTaskInput({ ...valid, productId: " ", impact: 11 });
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 2);
});
test("rejects unknown fields and oversized descriptions", () => {
  const result = validateTaskInput({ ...valid, description: "x".repeat(4001), admin: true });
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 2);
});
test("rejects non-object bodies", () => {
  assert.equal(validateTaskInput([]).ok, false);
  assert.equal(validateTaskInput(null).ok, false);
});
