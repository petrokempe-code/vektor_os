import test from "node:test";
import assert from "node:assert/strict";
import { validateMilestoneInput, validateTaskInput } from "../src/lib/validation.js";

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


test("accepts a milestone with a valid date and safe defaults", () => {
  const input = { productId: "product-1", title: "Beta-Launch", dueDate: "2027-02-28" };
  assert.deepEqual(validateMilestoneInput(input), {
    ok: true,
    data: { ...input, description: "" }
  });
});

test("rejects impossible dates, oversized text and unknown milestone fields", () => {
  const result = validateMilestoneInput({
    productId: "product-1",
    title: "Release",
    dueDate: "2027-02-30",
    description: "x".repeat(4001),
    completed: true
  });
  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 3);
});

test("rejects malformed milestone bodies and empty product identifiers", () => {
  assert.equal(validateMilestoneInput(null).ok, false);
  assert.equal(validateMilestoneInput({ productId: " ", title: "Release" }).ok, false);
});
