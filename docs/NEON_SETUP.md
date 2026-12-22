# Neon PostgreSQL setup

VEKTOR OS uses PostgreSQL through Prisma ORM 7. Neon is the managed PostgreSQL provider. This setup preserves the existing schema, migrations, API routes, and tests.

## 1. Runtime requirements

Use Node.js 22.20.0 or newer for the Neon agent skills. The repository pins 22.20.0 in `.nvmrc`.

## 2. Create or select a Neon project

1. Sign in to the Neon Console.
2. Create a PostgreSQL project (or select an existing project) in a region close to the application hosting region.
3. Open **Connect** and select the database, branch, and role for VEKTOR OS.
4. Copy the connection string twice: once with **Connection pooling** enabled and once with it disabled.

Neon credentials are secrets. Do not paste connection strings into chat, commit them to Git, or expose them through `NEXT_PUBLIC_*` variables. If a connection string has been shared publicly or in an unintended location, rotate its password before using it.

## 3. Configure GitHub Actions secrets

Open [Repository Actions secrets](https://github.com/petrokempe-code/vektor_os/settings/secrets/actions) and create both repository secrets:

| Secret name | Value to store | Purpose |
|---|---|---|
| `DATABASE_URL` | Pooled Neon URL (hostname contains `-pooler`) | Runtime application queries |
| `DIRECT_URL` | Direct Neon URL (hostname has no `-pooler`) | Prisma CLI and schema migrations |

Both URLs must target the same Neon project, branch, database, and role. Keep Neon's SSL parameters (normally `sslmode=require` and `channel_binding=require`) intact.

The migration workflow validates that both secrets exist, generates Prisma Client, and applies committed migrations through `DIRECT_URL`. Run **Actions → Database Migrations → Run workflow**. Leave the seed option disabled unless this is the first initialization of an empty database.

## 4. Configure the application host

Set `DATABASE_URL` to the pooled URL in the application hosting environment. Set `DIRECT_URL` there as well if deployment runs Prisma CLI commands or migrations. Configure `VEKTOR_ADMIN_TOKEN` separately as a strong random server-side secret. Never expose it to the browser.

## 5. Verify the database

After both GitHub secrets are configured, run the Database Migrations workflow. Then verify:

- `GET /api/health` reports database connectivity (if the route is included in the deployed revision).
- `GET /api/products` returns the five seeded portfolio modules if the seed option was selected.
- `GET /api/tasks` and `GET /api/milestones` respond successfully.

The GitHub Quality Gate uses its own temporary PostgreSQL service. Passing it verifies migrations and application behavior against PostgreSQL, but does not prove that the live Neon database is connected. A successful Database Migrations workflow is the evidence that the Neon credentials and migrations worked.

## 6. Install Neon agent tooling

From the repository root, run:

```bash
npx neon@latest init
```

Choose the recommended plugin setup where supported. Complete the Neon browser sign-in yourself when prompted, select the VEKTOR OS Neon project, and restart the coding agent afterward.

Do not share API keys, passwords, or full connection strings in chat. Store local values in `.env` (already ignored by Git) and hosted values in the relevant secret manager.
