# Neon Managed Better Auth

VEKTOR OS uses Neon Managed Better Auth for email/password accounts. Existing administrator-token endpoints remain available for operational automation; end-user accounts use a separate Better Auth session.

## Enable on the intended Neon branch

The repository-level `neon.ts` declares `auth: true`. Link the requested Neon project and production branch, then review and apply the config:

```bash
npm install -g neon@latest
# If global installation fails, use npx neon@latest
neon init -y --project-id wandering-sky-34531526 --branch production --services postgres,auth
neon config plan
neon deploy
neon neon-auth status
```

If a Neon command opens browser sign-in, finish sign-in in that browser. If the CLI times out or cannot authenticate, run `neon login` interactively and retry. Never paste an API key, database URL, password, or cookie secret into chat or commit it to Git.

## Local environment

Use the env file populated by `neon deploy` (normally `.env.local`; if the project already uses `.env`, preserve its existing values). Generate the app cookie secret locally:

```bash
openssl rand -base64 32
```

Set it as `NEON_AUTH_COOKIE_SECRET` in the local env file. Do not commit the env file. Neon supplies `NEON_AUTH_BASE_URL` after Auth is deployed.

## App routes

- `/auth`: email/password sign-up and sign-in; after either flow the page calls `getSession()` and displays the returned current user.
- `/account`: server-rendered protected page; redirects to `/auth` without a session.
- `/api/auth/[...path]`: Next.js proxy to Managed Better Auth.

The existing `/login` administrator-token flow and API authorization are intentionally preserved and are not replaced by end-user auth in this change.

## Verification checklist

1. Run `npm install`, `npm run typecheck`, `npm test`, and `npm run build`.
2. Start the app and open `/auth`.
3. Register a real mailbox with a unique email address and a strong test password.
4. Confirm the page reads the current user from `getSession()` and shows its user ID.
5. Open `/account` and confirm the server sees the same authenticated user.
6. Sign out, confirm `/account` redirects to `/auth`, then sign in again and reload to verify session restoration.
7. Remove the test account after verification if it is not intended to remain.

Do not report the flow as verified until exercised against the deployed Neon branch. Production rollout also requires a production email provider, trusted app domain, and review of the branch's email-verification policy.
