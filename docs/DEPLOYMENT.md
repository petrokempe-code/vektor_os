# Deployment: Netlify + Neon (kostenbewusster Start)

Diese Anleitung setzt VEKTOR OS mit einem dauerhaft kostenlosen Start-Stack auf. Beide Anbieter haben harte Freikontingente; bei Überschreitung wird der Dienst pausiert, statt automatisch in einen kostenpflichtigen Tarif zu wechseln. Die aktuellen Anbieterbedingungen und Limits sind vor dem Start zu prüfen.

## Zielarchitektur

- **GitHub:** Quellcode und CI.
- **Netlify Free:** Next.js-Hosting und automatische Deployments aus `main`.
- **Neon Free:** verwaltetes PostgreSQL.
- **Keine Railway-Ressourcen:** Das Railway-Testkonto ist abgelaufen; es wird kein bezahlter Railway-Tarif aktiviert.

## 1. Neon-Datenbank anlegen

1. Öffne https://console.neon.tech/ und melde dich an.
2. Erstelle ein Projekt namens `vektor-os-prod`.
3. Wähle eine Region in der EU, sofern verfügbar.
4. Öffne die Connect-Ansicht und kopiere die PostgreSQL-Verbindungszeichenfolge.
5. Für den ersten Start verwende die direkte (nicht gepoolte) Verbindungszeichenfolge für Migrationen. Bewahre sie vertraulich auf.

Neon Free beinhaltet derzeit unter anderem 100 CU-Stunden pro Projekt/Monat, 1 GB PostgreSQL-Speicher pro Projekt und 5 GB ausgehenden Transfer pro Projekt/Monat. Nach Verbrauch des Compute- oder Transferkontingents wird Compute bis zum nächsten Abrechnungszeitraum pausiert; ein Upgrade ist nicht automatisch erforderlich. Prüfe die aktuellen Grenzen: https://neon.com/docs/introduction/plans

## 2. GitHub-Migrationssecret setzen

Im Repository `petrokempe-code/vektor_os`:

1. Öffne **Settings → Secrets and variables → Actions**.
2. Lege das Repository-Secret `DATABASE_URL` an.
3. Füge dort die direkte Neon-Verbindungszeichenfolge ein (nicht in einen Commit, Issue oder Chat).
4. Öffne **Actions → Database Migrations → Run workflow**.
5. Starte den Workflow zunächst mit Seed = true, damit die fünf Portfolio-Grundmodule angelegt werden.

Der Migrationsworkflow führt die versionierten SQL-Migrationen aus. Das Secret wird nur im GitHub-Actions-Lauf verwendet.

## 3. Netlify-Hosting verbinden

1. Öffne https://app.netlify.com/ und melde dich an.
2. Wähle **Add new project → Import an existing project → GitHub**.
3. Verbinde das Repository `petrokempe-code/vektor_os` und den Branch `main`.
4. Netlify erkennt Next.js automatisch. Verwende zunächst die erkannten Build-Einstellungen; Build-Befehl ist `npm run build`.
5. Unter **Project configuration → Environment variables** setze:
   - `DATABASE_URL`: PostgreSQL-Verbindungszeichenfolge für den App-Betrieb.
   - `VEKTOR_ADMIN_TOKEN`: ein langes, zufällig erzeugtes Geheimnis (mindestens 32 zufällige Bytes).
6. Speichere die Variablen und löse ein neues Deployment aus.

Wenn Neon zusätzlich eine gepoolte Verbindungszeichenfolge anbietet, kann diese für `DATABASE_URL` im App-Hosting genutzt werden. Die direkte Verbindungszeichenfolge bleibt im GitHub-Secret für Migrationen. Für den ersten Betrieb mit sehr geringer Last kann zunächst dieselbe direkte URL verwendet werden; später sollte das Connection-Pooling separat verifiziert werden.

Netlify Free unterstützt kommerzielle Projekte, hat jedoch ein hartes monatliches Kontingent von 300 Credits. Bei Erreichen des Limits werden Projekte bis zum nächsten Abrechnungszeitraum pausiert; der Free-Tarif löst keine automatische Nachberechnung aus. Next.js wird unterstützt. Aktuelle Details: https://www.netlify.com/pricing/ und https://docs.netlify.com/frameworks/next-js/overview/

## 4. Inbetriebnahme prüfen

Nach dem ersten erfolgreichen Deployment:

- Öffne die von Netlify erzeugte HTTPS-URL.
- Rufe `/api/health` auf. Erwartet wird HTTP 200 mit `{"status":"ok","database":"connected"}`.
- Prüfe `/api/products`, `/api/tasks` und `/api/milestones`.
- Prüfe, dass Schreibzugriffe ohne gültigen Bearer-Token abgewiesen werden.
- Kontrolliere Netlify- und Neon-Nutzung, damit die kostenlosen Kontingente nicht unbemerkt ausgeschöpft werden.

## Sicherheitsregeln

- Niemals echte Zugangsdaten in Git committen oder in Chatnachrichten senden.
- `DATABASE_URL` und `VEKTOR_ADMIN_TOKEN` ausschließlich als serverseitige Secrets/Environment Variables setzen.
- Keine dieser Variablen mit dem Präfix `NEXT_PUBLIC_` veröffentlichen.
- Für Produktivdaten regelmäßige Exporte/Backups und Wiederherstellung testen. Der Free-Tarif ist kein Ersatz für ein geprüftes Backup- und Disaster-Recovery-Konzept.
- Noch keine echten Kundendaten oder Zahlungen verarbeiten, bevor Authentifizierung, Datenschutz, Backup und Betriebsüberwachung vollständig geprüft wurden.
