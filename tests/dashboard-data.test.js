import test from "node:test";
import assert from "node:assert/strict";
import { loadDashboardProducts } from "../src/lib/dashboard-data.js";

test("loadDashboardProducts uses persisted products and converts cents to euros", async () => {
  const fallbackProducts = [{ id: "fallback", name: "Fallback", status: "active", monthlyRevenue: 0 }];
  const result = await loadDashboardProducts({
    fallbackProducts,
    findMany: async () => [{
      id: "product-manager",
      name: "Product Manager AI",
      description: "Produktsteuerung",
      status: "active",
      monthlyRevenueCents: 12550,
      _count: { tasks: 4, milestones: 2 }
    }]
  });

  assert.equal(result.source, "database");
  assert.deepEqual(result.products, [{
    id: "product-manager",
    name: "Product Manager AI",
    description: "Produktsteuerung",
    status: "active",
    monthlyRevenue: 125.5,
    taskCount: 4,
    milestoneCount: 2
  }]);
});

test("loadDashboardProducts keeps local preview data when database access fails", async () => {
  const fallbackProducts = [{ id: "fallback", name: "Fallback", status: "active", monthlyRevenue: 0 }];
  const result = await loadDashboardProducts({
    fallbackProducts,
    findMany: async () => { throw new Error("database offline"); }
  });

  assert.equal(result.source, "fallback");
  assert.deepEqual(result.products, fallbackProducts);
  assert.match(result.error, /Datenbank/);
});
