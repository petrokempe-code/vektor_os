import test from "node:test";
import assert from "node:assert/strict";
import { summarizePortfolio } from "../src/lib/portfolio.js";

test("summarizePortfolio counts products and totals monthly revenue", () => {
  const result = summarizePortfolio([
    { id: "a", name: "Alpha", status: "active", monthlyRevenue: 120 },
    { id: "b", name: "Beta", status: "planned", monthlyRevenue: 0 },
    { id: "c", name: "Gamma", status: "active", monthlyRevenue: 80 }
  ]);

  assert.deepEqual(result, {
    totalProducts: 3,
    activeProducts: 2,
    plannedProducts: 1,
    monthlyRevenue: 200
  });
});

test("summarizePortfolio returns zero totals for an empty portfolio", () => {
  assert.deepEqual(summarizePortfolio([]), {
    totalProducts: 0,
    activeProducts: 0,
    plannedProducts: 0,
    monthlyRevenue: 0
  });
});
