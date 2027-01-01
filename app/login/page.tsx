"use client";

import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (!response.ok) {
        setError("Anmeldung fehlgeschlagen. Token prüfen.");
        return;
      }
      window.location.assign("/");
    } catch {
      setError("Verbindung fehlgeschlagen. Bitte erneut versuchen.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <section className="main-panel" style={{ maxWidth: 560, margin: "10vh auto", width: "100%" }}>
        <span className="eyebrow">VEKTOR OPERATING SYSTEM</span>
        <h1>Administrator-Anmeldung</h1>
        <p className="muted">Melde dich mit dem serverseitig konfigurierten Admin-Token an. Das Token wird nicht im Browser gespeichert oder angezeigt.</p>
        <form onSubmit={submit} style={{ display: "grid", gap: 12, maxWidth: 420 }}>
          <label htmlFor="admin-token">Admin-Token</label>
          <input id="admin-token" type="password" autoComplete="current-password" value={token} onChange={(event) => setToken(event.target.value)} required />
          <button type="submit" disabled={busy || !token}>{busy ? "Anmeldung läuft …" : "Sicher anmelden"}</button>
          {error ? <p role="alert">{error}</p> : null}
        </form>
      </section>
    </main>
  );
}
