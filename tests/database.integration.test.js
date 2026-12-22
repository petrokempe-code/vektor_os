import test from "node:test";
import assert from "node:assert/strict";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

test("PostgreSQL migration and seed expose the five portfolio products", {
  skip: !process.env.DATABASE_URL
}, async () => {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
  });

  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "asc" },
      include: { _count: { select: { tasks: true, milestones: true } } }
    });

    assert.equal(products.length, 5);
    assert.deepEqual(products.map((product) => product.id).sort(), [
      "business-builder",
      "finance-analytics",
      "market-intelligence",
      "marketing-engine",
      "product-manager"
    ].sort());
    assert.ok(products.every((product) => Number.isInteger(product.monthlyRevenueCents)));
    assert.ok(products.every((product) => Number.isInteger(product._count.tasks)));
  } finally {
    await prisma.$disconnect();
  }
});
