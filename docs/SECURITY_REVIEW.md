# Security review: API read access

**Review date:** 2027-01-01  
**Scope:** Current App Router API handlers and admin-write authorization  
**Status:** Findings documented; no production deployment or external penetration test was performed.

## Executive summary

The write endpoints for tasks and milestones require the server-side `VEKTOR_ADMIN_TOKEN`. However, the current read endpoints return portfolio and operational data without authentication:

- `GET /api/products` returns product names, descriptions, status and task/milestone counts.
- `GET /api/tasks` returns backlog titles, descriptions, prioritization inputs and scores.
- `GET /api/milestones` returns roadmap titles, descriptions, due dates and completion state.

If the application is deployed on a publicly reachable URL, these endpoints can disclose internal business plans to any visitor. A private dashboard UI does not protect API routes.

## Findings

### P1 — Unauthenticated access to internal portfolio data

**Affected files:** `app/api/products/route.ts`, `app/api/tasks/route.ts`, `app/api/milestones/route.ts`

The GET handlers query PostgreSQL and return records without checking an authenticated user or session. The task and milestone records may contain non-public product strategy, launch plans and prioritization information.

**Recommended remediation:**

1. Introduce a real user authentication/session layer (for example, an established OIDC provider or managed auth service).
2. Require an authenticated session and an explicit authorization policy for all three GET routes.
3. Keep the admin bearer token server-side only. Never place it in a `NEXT_PUBLIC_*` variable or browser bundle.
4. Update the dashboard to use the authenticated session; do not make the browser send a long-lived admin token.
5. Add route tests proving unauthenticated requests receive 401/403 and authorized requests receive the expected data.

**Deployment decision:** Do not publish sensitive portfolio data on a public deployment until this is addressed. If the deployment is intentionally public, treat the current API responses as public information.

### P2 — Shared bearer-token administration

**Affected files:** `src/lib/admin-auth.js`, `app/api/tasks/route.ts`, `app/api/milestones/route.ts`

The current write authorization compares a bearer token in constant time and correctly fails closed when `VEKTOR_ADMIN_TOKEN` is absent. This is a useful baseline, but a single shared token has no user identity, role separation, or per-user revocation.

**Recommended remediation:**

- Replace shared-token writes with authenticated sessions and role-based authorization before inviting other users.
- Rotate the token immediately if it is ever exposed.
- Keep secrets in the hosting provider's encrypted environment settings and restrict access to those settings.
- Add request-size limits and rate limiting at the hosting or edge layer.

### P2 — Health endpoint reveals operational state

**Affected file:** `app/api/health/route.ts`

The endpoint is intentionally useful for uptime checks. Ensure its failure reason remains generic and never includes connection strings, credentials, SQL details or provider internals. Keep detailed diagnostics in server logs only.

## Existing positive controls observed

- Admin write routes fail closed when `VEKTOR_ADMIN_TOKEN` is missing.
- Token comparison uses `timingSafeEqual` after checking equal buffer lengths.
- Task and milestone inputs have field allowlists, length/range checks and date validation.
- Database errors from task/product/milestone routes return generic client-facing messages.
- The dashboard distinguishes local preview data from persisted revenue and does not present preview values as real income.

## Verification still required before production

- Confirm hosting environment variables are configured without exposing their values.
- Verify authentication and authorization on every data-bearing route.
- Run automated route-level tests for 401/403, validation, and successful authorized access.
- Confirm HTTPS, secure cookie settings, rate limits, backups and database least-privilege access.
- Review privacy notice, data retention and applicable GDPR obligations before storing personal/customer data.

## Scope limitations

This is a source-code review of the listed repository files, not a penetration test, legal opinion, or certification. No production endpoint, database, secret value or customer data was accessed.
