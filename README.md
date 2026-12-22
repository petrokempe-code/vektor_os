# VEKTOR OS

Venture Operating System — zentrale Steuerung für ein Portfolio aus fünf unabhängigen digitalen Produkten mit gemeinsamer Infrastruktur.

## Aktueller Stand

**Release:** 0.1.0 — Foundation

- Next.js App Router, React und TypeScript
- Dashboard für fünf Portfolio-Module
- Portfolio-Kennzahlen aus einer gemeinsamen Datenquelle
- Verhaltenstests mit Node.js Test Runner
- GitHub Actions Quality Gate (Tests, TypeScript, Production Build)

## Start lokal

```bash
npm install
npm run dev
```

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
