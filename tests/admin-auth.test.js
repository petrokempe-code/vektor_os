import test from "node:test";
import assert from "node:assert/strict";
import { isAuthorizedAdmin, isAuthorizedAdminRequest } from "../src/lib/admin-auth.js";

test("accepts only an exact bearer token", () => {
  assert.equal(isAuthorizedAdmin("Bearer secret-token", "secret-token"), true);
  assert.equal(isAuthorizedAdmin("Bearer wrong", "secret-token"), false);
  assert.equal(isAuthorizedAdmin("secret-token", "secret-token"), false);
});
test("fails closed when no server token is configured", () => {
  assert.equal(isAuthorizedAdmin("Bearer anything", ""), false);
  assert.equal(isAuthorizedAdmin(undefined, "secret-token"), false);
});

test("request authorization accepts the HttpOnly session cookie", () => {
  const request = new Request("https://example.test/api/tasks", {
    headers: { cookie: `other=value; vektor_admin_session=${encodeURIComponent("secret-token")}` },
  });
  assert.equal(isAuthorizedAdminRequest(request, "secret-token"), true);
});

test("request authorization rejects missing and malformed cookies", () => {
  assert.equal(isAuthorizedAdminRequest(new Request("https://example.test"), "secret-token"), false);
  assert.equal(isAuthorizedAdminRequest(new Request("https://example.test", {
    headers: { cookie: "vektor_admin_session=wrong" },
  }), "secret-token"), false);
  assert.equal(isAuthorizedAdminRequest(new Request("https://example.test", {
    headers: { cookie: "vektor_admin_session=%E0%A4%A" },
  }), "secret-token"), false);
});
