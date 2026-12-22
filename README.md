# VEKTOR OS

Venture Operating System — zentrale Steuerung für ein Portfolio aus fünf unabhängigen digitalen Produkten mit gemeinsamer Infrastruktur.

## Aktueller Stand

**Release:** 0.4.0 — Portfolio module logic

- Next.js App Router, React und TypeScript
- Dashboard für fünf Portfolio-Module
- Portfolio-Kennzahlen aus einer gemeinsamen Datenquelle
- Verhaltenstests mit Node.js Test Runner
- Market Intelligence: gewichteter Opportunity-Score für recherchierte Eingabedaten
- Business Builder: Unit Economics, Break-even und Validierungs-Gates
- Marketing Engine: Funnel-, CPA- und ROAS-Kennzahlen
- Finance & Analytics: Ergebnis, Bruttomarge und Cash-Runway
- PostgreSQL/Prisma-Persistenzschema und lesende API-Grundlage
- GitHub Actions Quality Gate (Tests, TypeScript, Production Build)

## Start lokal

```bash
npm install
npm run dev
```

## PostgreSQL einrichten

1. PostgreSQL-Datenbank bereitstellen.
2. `.env.example` nach `.env` kopieren und `DATABASE_URL` lokal eintragen.
3. Schema anwenden und Prisma Client generieren: `npm run db:push`.
4. Portfolio-Grunddaten anlegen: `npm run db:seed`.
5. Entwicklungsserver starten: `npm run dev`.

Die API stellt lesende Endpunkte unter `/api/products` und `/api/tasks` bereit. Aufgaben können über `POST /api/tasks` mit `Authorization: Bearer <VEKTOR_ADMIN_TOKEN>` angelegt werden. Schreibzugriff bleibt deaktiviert, solange `VEKTOR_ADMIN_TOKEN` serverseitig nicht gesetzt ist. Der Token gehört ausschließlich in die Hosting-Umgebungsvariablen, niemals in den Browser oder ins Repository. Ohne gültige `DATABASE_URL` antworten sie mit HTTP 503; das Dashboard verwendet bis zur Datenbankkonfiguration weiterhin seine lokalen Startdaten. Schreibende API-Endpunkte werden erst zusammen mit Authentifizierung und Zugriffsschutz aktiviert. Niemals echte Zugangsdaten in Git committen.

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
