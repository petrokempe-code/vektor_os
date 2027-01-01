# Deployment: Netlify + Neon (kostenbewusster Start)

Diese Anleitung beschreibt einen kostenbewussten Start-Stack. Free-Tarife haben Nutzungsgrenzen und Anbieterbedingungen, die sich ändern können. Prüfe vor dem Start die aktuellen Limits und Abrechnungsregeln. Es wird durch diese Anleitung kein kostenpflichtiger Tarif aktiviert.

## Zielarchitektur

- **GitHub:** Quellcode, CI und versionierte Datenbankmigrationen.
- **Netlify Free:** Next.js-Hosting und automatische Deployments aus `main`.
- **Neon Free:** verwaltetes PostgreSQL.
- **Keine Railway-Ressourcen:** Es wird kein kostenpflichtiger Railway-Tarif aktiviert.

## 1. Neon-Datenbank anlegen

1. Öffne https://console.neon.tech/ und melde dich an.
2. Erstelle ein Projekt namens `vektor-os-prod`.
3. Wähle eine EU-Region, sofern verfügbar.
4. Lege zwei Verbindungszeichenfolgen für dieselbe Datenbank, denselben Branch und dieselbe Rolle bereit:
   - gepoolt für `DATABASE_URL` (App-Runtime)
   - direkt, nicht gepoolt, für `DIRECT_URL` (Prisma CLI und Migrationen)
5. Bewahre beide Verbindungszeichenfolgen vertraulich auf.

Aktuelle Tarifgrenzen und Bedingungen: https://neon.com/docs/introduction/plans

## 2. GitHub-Migrationssecrets setzen

Im Repository `petrokempe-code/vektor_os`:

1. Öffne **Settings → Secrets and variables → Actions**.
2. Lege die Repository-Secrets `DATABASE_URL` (gepoolt) und `DIRECT_URL` (direkt) an.
3. Füge die Verbindungszeichenfolgen ausschließlich dort ein, nicht in Commits, Issues oder Chatnachrichten.
4. Öffne **Actions → Database Migrations → Run workflow**.
5. Aktiviere Seed nur bei der initialen Einrichtung einer leeren Datenbank.

Der Workflow führt versionierte Migrationen aus. Seed ist optional und verwendet Upserts für die fünf Portfolio-Grundmodule.

## 3. Netlify-Hosting verbinden

1. Öffne https://app.netlify.com/ und melde dich an.
2. Wähle **Add new project → Import an existing project → GitHub**.
3. Verbinde das Repository `petrokempe-code/vektor_os` und den Branch `main`.
4. Verwende zunächst die erkannten Next.js-Build-Einstellungen; Build-Befehl ist `npm run build`.
5. Unter **Project configuration → Environment variables** setze:
   - `DATABASE_URL`: gepoolte PostgreSQL-Verbindungszeichenfolge.
   - `VEKTOR_ADMIN_TOKEN`: ein langes, zufällig erzeugtes Geheimnis (mindestens 32 zufällige Bytes).
6. Speichere die Variablen und löse ein neues Deployment aus.

`DIRECT_URL` wird für die Prisma CLI und Migrationen in GitHub Actions verwendet; es muss nicht als öffentliche oder clientseitige Variable bereitgestellt werden. Falls Hosting-seitige Migrationen später ausdrücklich eingerichtet werden, ist die direkte URL als serverseitiges Secret zu behandeln.

Aktuelle Netlify-Tarife und Framework-Unterstützung: https://www.netlify.com/pricing/ und https://docs.netlify.com/frameworks/next-js/overview/

## 4. Inbetriebnahme prüfen

Nach dem Deployment:

- Öffne die von Netlify erzeugte HTTPS-URL.
- Rufe `/api/health` auf und prüfe den tatsächlichen Status der Datenbankverbindung.
- Prüfe `/api/products`, `/api/tasks` und `/api/milestones`.
- Prüfe, dass Schreibzugriffe ohne gültigen Bearer-Token abgewiesen werden.
- Kontrolliere Netlify- und Neon-Nutzung regelmäßig.

## Sicherheitsregeln

- Niemals echte Zugangsdaten in Git committen oder in Chatnachrichten senden.
- `DATABASE_URL`, `DIRECT_URL` und `VEKTOR_ADMIN_TOKEN` ausschließlich als serverseitige Secrets/Environment Variables setzen.
- Keine dieser Variablen mit dem Präfix `NEXT_PUBLIC_` veröffentlichen.
- Für Produktivdaten regelmäßige Exporte/Backups und Wiederherstellung testen.
- Keine echten Kundendaten oder Zahlungen verarbeiten, bevor Authentifizierung, Datenschutz, Backup und Betriebsüberwachung vollständig geprüft wurden.
