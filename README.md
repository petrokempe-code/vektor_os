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
- Geschützte Lese- und Schreibzugriffe mit serverseitiger Admin-Sitzung oder Bearer-Token und Eingabevalidierung
- GitHub Actions Quality Gate (Tests, TypeScript, Produktions-Build und npm audit)

## Lokal starten
Voraussetzungen: Node.js 22.20.0 (siehe .nvmrc) und eine PostgreSQL-Datenbank.

```bash
npm install
cp .env.example .env
# DATABASE_URL (Runtime) und DIRECT_URL (Migrationen) lokal eintragen
# VEKTOR_ADMIN_TOKEN als zufälligen geheimen Wert setzen
npm run db:generate
npm run db:migrate:deploy
npm run db:seed
npm run dev
```

## Neon / PostgreSQL-Verbindung
Für Neon werden zwei Verbindungszeichenfolgen verwendet:
- DATABASE_URL: gepoolte Verbindung (Hostname enthält -pooler) für normale App-Abfragen.
- DIRECT_URL: direkte, nicht gepoolte Verbindung für Prisma CLI und Migrationen.

Beide URLs müssen auf dieselbe Neon-Datenbank, denselben Branch und dieselbe Rolle zeigen. SSL-Parameter von Neon beibehalten. Details: docs/NEON_SETUP.md.

## Datenbankmigrationen
Schemaänderungen werden unter prisma/migrations/ versioniert. Für produktive Umgebungen wird prisma migrate deploy verwendet; db:push ist nur für lokale Experimente gedacht.

Für GitHub:
1. In den Repository-Einstellungen unter Settings → Secrets and variables → Actions zwei Repository-Secrets anlegen: DATABASE_URL (gepoolt) und DIRECT_URL (direkt).
2. Unter Actions → Database Migrations → Run workflow den Migrationsworkflow manuell starten.
3. Die optionale Seed-Checkbox nur bei der initialen Einrichtung einer leeren Datenbank aktivieren.
4. VEKTOR_ADMIN_TOKEN separat als serverseitiges Secret beim späteren Hosting konfigurieren. Niemals als NEXT_PUBLIC_* Variable veröffentlichen.

Der Migrationsworkflow prüft zuerst, ob beide Datenbank-Secrets vorhanden sind. Ohne echte Neon-Verbindung sind Migrationen und persistente API-Zugriffe nicht verifiziert.

## Produktivbereitstellung
Die kostenbewusste Startkonfiguration mit Netlify Free und Neon Free ist in docs/DEPLOYMENT.md beschrieben. Es wird kein kostenpflichtiger Tarif automatisch aktiviert.

## API
- GET /api/health — öffentlicher technischer Healthcheck (keine Geschäftsdatensätze).
- POST /api/auth/login — prüft das serverseitige Admin-Token und setzt ein HttpOnly-Sitzungscookie.
- POST /api/auth/logout — beendet die Admin-Sitzung.
- GET /api/products, GET /api/tasks, GET /api/milestones — Admin-Sitzung oder Bearer-Token erforderlich.
- POST /api/tasks, POST /api/milestones — Admin-Sitzung oder Bearer-Token erforderlich.

Ohne erreichbare Datenbank antworten Datenbank-Endpunkte mit HTTP 503. Private Datenrouten antworten ohne gültige Admin-Autorisierung mit HTTP 401. Schreibzugriffe bleiben deaktiviert, solange VEKTOR_ADMIN_TOKEN serverseitig nicht gesetzt ist.

## Erster Umsatz
Der erste bezahlte Pilot und die Validierung des Kundennutzens haben Vorrang vor weiteren Portfolio-Modulen. Der konkrete Test, die Abnahmekriterien und die Nachweisführung stehen in docs/REVENUE_LAUNCH.md. Es wird kein Kunde oder Umsatz behauptet, bevor eine Zahlung tatsächlich eingegangen und abgeglichen ist.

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
Die Startwerte sind keine echten Umsätze. Eine produktive Datenbank muss separat bereitgestellt und mit beiden Verbindungsvariablen verbunden werden. Es gibt noch keine produktive Zahlungsanbindung oder automatisierte Einnahmen.
