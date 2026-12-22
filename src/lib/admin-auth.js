import { timingSafeEqual } from "node:crypto";

/** Admin writes stay disabled until a server-side VEKTOR_ADMIN_TOKEN is configured. */
export function isAuthorizedAdmin(authorization, configuredToken = process.env.VEKTOR_ADMIN_TOKEN) {
  if (!configuredToken || typeof authorization !== "string") return false;
  const prefix = "Bearer ";
  if (!authorization.startsWith(prefix)) return false;
  const supplied = Buffer.from(authorization.slice(prefix.length));
  const expected = Buffer.from(configuredToken);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}
