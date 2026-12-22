# VEKTOR OS

Venture Operating System — zentrale Steuerung für ein Portfolio aus fünf unabhängigen digitalen Produkten mit gemeinsamer Infrastruktur.

## Aktueller Stand

**Release:** 0.4.0 — Portfolio module logic

- Next.js 16 App Router, React 19 und TypeScript
- Prisma ORM 7.10.1 mit PostgreSQL-Treiberadapter
- Dashboard für fünf Portfolio-Module mit dynamischer PostgreSQL-Datenquelle und klar gekennzeichnetem lokalen Fallback
- Portfolio-Kennzahlen aus einer gemeinsamen Datenquelle
- Verhaltenstests mit Node.js Test Runner
- Market Intelligence: gewichteter Opportunity-Score für recherchierte Eingabedaten
- Business Builder: Unit Economics, Break-even und Validierungs-Gates
- Marketing Engine: Funnel-, CPA- und ROAS-Kennzahlen
- Finance & Analytics: Ergebnis, Bruttomarge und Cash-Runway
- PostgreSQL/Prisma-Persistenzschema sowie Produkt-, Aufgaben- und Meilenstein-APIs
- Geschützte Schreibzugriffe mit serverseitigem Admin-Token und Eingabevalidierung
- GitHub Actions Quality Gate (Tests, TypeScript, Production Build)

## Start lokal

```bash
npm install
npm run dev
```

## PostgreSQL einrichten

Voraussetzungen: Node.js 20.9 oder neuer (empfohlen Node.js 22) und eine PostgreSQL-Datenbank.

1. PostgreSQL-Datenbank bereitstellen.
2. `.env.example` nach `.env` kopieren und `DATABASE_URL` lokal eintragen.
3. Abhängigkeiten installieren: `npm install`.
4. Prisma Client generieren: `npm run db:generate`.
5. Schema anwenden: `npm run db:push`.
6. Portfolio-Grunddaten anlegen: `npm run db:seed`.
7. Entwicklungsserver starten: `npm run dev`.

Prisma ORM 7 verwendet den PostgreSQL-Treiberadapter (`@prisma/adapter-pg`) und die CLI-Konfiguration in `prisma.config.ts`. Ohne konfigurierte Datenbank wird für die Client-Generierung nur eine lokale Platzhalter-URL verwendet; Datenbankzugriffe funktionieren erst mit einer echten `DATABASE_URL`.

Die API stellt lesende Endpunkte unter `/api/products`, `/api/tasks` und `/api/milestones` bereit. Aufgaben können über `POST /api/tasks`, Roadmap-Meilensteine über `POST /api/milestones` mit `Authorization: Bearer <VEKTOR_ADMIN_TOKEN>` angelegt werden. Meilensteine akzeptieren `productId`, `title`, optional `description` und ein optionales Fälligkeitsdatum im Format `YYYY-MM-DD`. Schreibzugriffe bleiben deaktiviert, solange `VEKTOR_ADMIN_TOKEN` serverseitig nicht gesetzt ist. Der Token gehört ausschließlich in die Hosting-Umgebungsvariablen, niemals in den Browser oder ins Repository. Ohne gültige `DATABASE_URL` antworten die Datenbank-Endpunkte mit HTTP 503; das Dashboard verwendet bis zur Datenbankkonfiguration weiterhin seine lokalen Startdaten. Niemals echte Zugangsdaten in Git committen.

## Qualität prüfen

```bash
npm test
npm run typecheck
npm run build
```

## Portfolio-Module

1. Product Manager AI — Produktvision, Anforderungen, Roadmaps und Priorisierung
2. Market Intelligence — Markt-, Wettbewerbs- und Chancenanalysen
3. Business Builder — Geschäftsmodelle, Validierung und Umsetzung
4. Marketing Engine — Kampagnen, Inhalte, Vertrieb und Automatisierung
5. Finance & Analytics — Umsatz, Kosten, Liquidität und Kennzahlen

## Architekturprinzip

Die Module bleiben fachlich unabhängig. Gemeinsame Authentifizierung, Datenhaltung, Ereignisse und Observability werden als zentrale Plattformdienste ergänzt. Integrationen mit Zahlungs- und Drittanbieterdiensten werden erst nach expliziter Konfiguration von Zugangsdaten aktiviert.

## Hinweis

Die Kennzahlen im ersten Dashboard sind Startwerte und keine echten Umsatzdaten. Es gibt noch keine produktive Zahlungsanbindung oder automatisierte Einnahmen.
