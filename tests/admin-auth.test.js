import test from "node:test";
import assert from "node:assert/strict";
import { isAuthorizedAdmin } from "../src/lib/admin-auth.js";

test("accepts only an exact bearer token", () => {
  assert.equal(isAuthorizedAdmin("Bearer secret-token", "secret-token"), true);
  assert.equal(isAuthorizedAdmin("Bearer wrong", "secret-token"), false);
  assert.equal(isAuthorizedAdmin("secret-token", "secret-token"), false);
});
test("fails closed when no server token is configured", () => {
  assert.equal(isAuthorizedAdmin("Bearer anything", ""), false);
  assert.equal(isAuthorizedAdmin(undefined, "secret-token"), false);
});
