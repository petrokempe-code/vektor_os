import test from "node:test";
import assert from "node:assert/strict";
import { checkDatabaseHealth } from "../src/lib/database-health.js";

test("database health returns 503 when DATABASE_URL is missing without querying", async () => {
  let queried = false;
  const result = await checkDatabaseHealth({
    databaseUrl: "",
    query: async () => { queried = true; }
  });
  assert.equal(result.ok, false);
  assert.equal(result.status, 503);
  assert.equal(queried, false);
});

test("database health returns 200 after a successful query", async () => {
  const result = await checkDatabaseHealth({
    databaseUrl: "postgresql://configured",
    query: async () => 1
  });
  assert.deepEqual(result, { ok: true, status: 200, reason: null });
});

test("database health returns a sanitized 503 when the query fails", async () => {
  const result = await checkDatabaseHealth({
    databaseUrl: "postgresql://configured",
    query: async () => { throw new Error("secret host and password must not leak"); }
  });
  assert.equal(result.ok, false);
  assert.equal(result.status, 503);
  assert.equal(result.reason, "Database connection failed.");
  assert.equal(JSON.stringify(result).includes("password"), false);
});
