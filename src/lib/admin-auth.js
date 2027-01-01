import { timingSafeEqual } from "node:crypto";

/** Admin writes and private reads stay disabled until a server-side token is configured. */
export function isAuthorizedAdmin(authorization, configuredToken = process.env.VEKTOR_ADMIN_TOKEN) {
  if (!configuredToken || typeof authorization !== "string") return false;
  const prefix = "Bearer ";
  if (!authorization.startsWith(prefix)) return false;
  return safeTokenEqual(authorization.slice(prefix.length), configuredToken);
}

function safeTokenEqual(suppliedToken, configuredToken) {
  const supplied = Buffer.from(suppliedToken);
  const expected = Buffer.from(configuredToken);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

/** Accept either an Authorization header or the HttpOnly browser session cookie. */
export function isAuthorizedAdminRequest(request, configuredToken = process.env.VEKTOR_ADMIN_TOKEN) {
  if (!configuredToken) return false;
  const authorization = request.headers.get("authorization");
  if (isAuthorizedAdmin(authorization, configuredToken)) return true;
  const cookieHeader = request.headers.get("cookie") ?? "";
  const cookie = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith("vektor_admin_session="));
  if (!cookie) return false;
  let suppliedToken;
  try {
    suppliedToken = decodeURIComponent(cookie.slice("vektor_admin_session=".length));
  } catch {
    return false;
  }
  return safeTokenEqual(suppliedToken, configuredToken);
}
