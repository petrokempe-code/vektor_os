# VEKTOR OS

Venture Operating System — zentrale Steuerung für ein Portfolio aus fünf unabhängigen digitalen Produkten mit gemeinsamer Infrastruktur.

## Aktueller Stand

**Release:** 0.5.0 — Database-backed portfolio dashboard

- Next.js 16 App Router, React 19 und TypeScript
- Prisma ORM 7.10.1 mit PostgreSQL-Treiberadapter
- Dashboard mit dynamischer PostgreSQL-Datenquelle und klar gekennzeichnetem lokalem Fallback
- Portfolio-Kennzahlen und Produktaufgaben aus einer gemeinsamen Datenquelle
- Verhaltenstests mit Node.js Test Runner
- Market Intelligence, Business Builder, Marketing Engine und Finance & Analytics: getestete Kernlogik
- Versionierte PostgreSQL-Migrationen und kontrollierter GitHub-Migrationsworkflow
- Geschützte Schreibzugriffe mit serverseitigem Admin-Token und Eingabevalidierung
- GitHub Actions Quality Gate (Tests, TypeScript, Produktions-Build und npm audit)

## Lokal starten

Voraussetzungen: Node.js 20.9 oder neuer (empfohlen Node.js 22) und eine PostgreSQL-Datenbank.

```bash
npm install
cp .env.example .env
# DATABASE_URL und VEKTOR_ADMIN_TOKEN in .env lokal eintragen
npm run db:generate
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

## Datenbankmigrationen

Schemaänderungen werden unter `prisma/migrations/` versioniert. Für produktive Umgebungen wird `prisma migrate deploy` verwendet; `db:push` ist nur für lokale Experimente gedacht.

Für GitHub:
1. In den Repository-Einstellungen unter **Settings → Secrets and variables → Actions** ein Repository-Secret `DATABASE_URL` anlegen.
2. Unter **Actions → Database Migrations → Run workflow** den Migrationsworkflow manuell starten.
3. Die optionale Seed-Checkbox nur bei der initialen Einrichtung aktivieren. Der Seed verwendet Upserts für die fünf Portfolio-Grundmodule.
4. `VEKTOR_ADMIN_TOKEN` separat als serverseitiges Secret beim späteren Hosting konfigurieren. Niemals als `NEXT_PUBLIC_*` Variable veröffentlichen.

Der Migrationsworkflow prüft zuerst, ob `DATABASE_URL` vorhanden ist, und bricht andernfalls mit einer verständlichen Fehlermeldung ab. Ohne echte Datenbankverbindung sind Migrationen und persistente API-Zugriffe nicht verifiziert.

## Produktivbereitstellung

Die kostengünstige Startkonfiguration mit Netlify Free und Neon Free ist in **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** beschrieben. Sie enthält die Schritte für Datenbank, GitHub-Secret, Hosting-Environment-Variablen und den abschließenden Healthcheck. Es wird kein kostenpflichtiger Tarif automatisch aktiviert.

## API

- `GET /api/health` — PostgreSQL-Readiness-Check (HTTP 200 bei Verbindung, sonst 503)
- `GET /api/products`
- `GET /api/tasks`
- `POST /api/tasks` — Bearer-Token erforderlich
- `GET /api/milestones`
- `POST /api/milestones` — Bearer-Token erforderlich

Ohne erreichbare Datenbank antworten Datenbank-Endpunkte mit HTTP 503. Schreibzugriffe bleiben deaktiviert, solange `VEKTOR_ADMIN_TOKEN` serverseitig nicht gesetzt ist.

## Qualität prüfen

```bash
npm test
npm run typecheck
npm run build
npm audit --audit-level=moderate
```

## Portfolio-Module

1. Product Manager AI — Produktvision, Anforderungen, Roadmaps und Priorisierung
2. Market Intelligence — Markt-, Wettbewerbs- und Chancenanalysen
3. Business Builder — Geschäftsmodelle, Validierung und Umsetzung
4. Marketing Engine — Kampagnen, Inhalte, Vertrieb und Automatisierung
5. Finance & Analytics — Umsatz, Kosten, Liquidität und Kennzahlen

## Hinweis

Die Startwerte sind keine echten Umsätze. Eine produktive Datenbank muss separat bereitgestellt und mit einem Secret verbunden werden. Es gibt noch keine produktive Zahlungsanbindung oder automatisierte Einnahmen.
