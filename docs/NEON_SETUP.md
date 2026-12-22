# Neon PostgreSQL setup

VEKTOR OS already uses PostgreSQL through Prisma. Neon is the managed PostgreSQL provider; this setup keeps the existing schema, migrations, API routes, and tests.

## 1. Runtime requirements

Use Node.js 22.20.0 or newer for the Neon agent skills. The repository pins 22.20.0 in `.nvmrc`.

## 2. Create or select a Neon project

1. Sign in to the Neon Console.
2. Create a PostgreSQL project (or select an existing project) in a region close to the application hosting region.
3. Open **Connect** and select the database and role for VEKTOR OS.
4. Copy the connection string. Keep it private; do not commit it to Git.

For the initial migration workflow, use the direct (non-pooled) connection string. Add the SSL option required by Neon (normally `sslmode=require`). Do not put credentials in source files or `NEXT_PUBLIC_*` variables.

## 3. Configure GitHub Actions

In the repository settings, add an Actions repository secret:

- Name: `DATABASE_URL`
- Value: the Neon PostgreSQL connection string

The existing workflow `.github/workflows/database-migrate.yml` reads this secret, generates Prisma Client, and applies the committed migrations. It can optionally seed the five portfolio modules.

Run **Actions → Database Migrations → Run workflow**. Leave the seed option disabled unless this is the first initialization of an empty database.

## 4. Configure the application host

Set the same `DATABASE_URL` secret/environment variable in the deployment platform. Configure `VEKTOR_ADMIN_TOKEN` separately as a strong random server-side secret. Never expose it to the browser.

## 5. Verify the database

After configuring the secret, run the Database Migrations workflow. Then verify:

- `GET /api/health` reports database connectivity.
- `GET /api/products` returns the five seeded portfolio modules (if seed was selected).
- `GET /api/tasks` and `GET /api/milestones` respond successfully.

The GitHub Quality Gate uses its own ephemeral PostgreSQL service; passing it verifies migrations and application behavior against PostgreSQL, but does not prove that the live Neon database is connected. A successful Database Migrations workflow is the evidence that Neon credentials and migrations worked.

## 6. Install Neon agent tooling

From the repository root, run:

```bash
npx neon@latest init
```

Choose the recommended plugin setup where supported. Complete the Neon browser sign-in yourself when prompted, select the VEKTOR OS Neon project, and restart the coding agent afterward.

The CLI's agent-skill installation requires Node.js 22.20 or newer. Do not paste API keys, passwords, or full connection strings into chat or commit them to Git.
