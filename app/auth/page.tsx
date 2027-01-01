"use client";

import { FormEvent, useState } from "react";
import { createAuthClient } from "@neon/auth/next";

const authClient = createAuthClient();
type AuthUser = { id: string; email: string; name?: string | null };

export default function AuthPage() {
  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password });
      if (result.error) throw new Error(result.error.message || "Authentifizierung fehlgeschlagen.");
      const current = await authClient.getSession();
      if (current.error) throw new Error(current.error.message || "Sitzung konnte nicht gelesen werden.");
      if (!current.data?.user) throw new Error("Keine aktive Sitzung. Bitte E-Mail-Verifizierung und Neon-Branch-Einstellungen prüfen.");
      setUser(current.data.user as AuthUser); setPassword("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Authentifizierung fehlgeschlagen.");
    } finally { setBusy(false); }
  }

  async function signOut() {
    setBusy(true); setError("");
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error(result.error.message || "Abmeldung fehlgeschlagen.");
      setUser(null); setMode("signin");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Abmeldung fehlgeschlagen."); }
    finally { setBusy(false); }
  }

  return <main className="shell"><section className="main-panel" style={{ maxWidth: 560, margin: "8vh auto", width: "100%" }}>
    <span className="eyebrow">VEKTOR OPERATING SYSTEM</span><h1>Dein Konto</h1>
    {user ? <div style={{ display: "grid", gap: 12 }}>
      <p role="status">Angemeldet als <strong>{user.name || user.email}</strong></p>
      <p className="muted">Benutzer-ID: {user.id}</p><p className="muted">Aktuelle Sitzung erfolgreich über Neon Managed Better Auth ausgelesen.</p>
      <a href="/account">Geschützten Kontobereich öffnen</a>
      <button type="button" onClick={signOut} disabled={busy}>{busy ? "Bitte warten …" : "Abmelden"}</button>
    </div> : <>
      <div style={{ display: "flex", gap: 8, margin: "20px 0" }}>
        <button type="button" aria-pressed={mode === "signup"} onClick={() => { setMode("signup"); setError(""); }}>Konto erstellen</button>
        <button type="button" aria-pressed={mode === "signin"} onClick={() => { setMode("signin"); setError(""); }}>Anmelden</button>
      </div>
      <form onSubmit={submit} style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        {mode === "signup" && <><label htmlFor="auth-name">Name</label><input id="auth-name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} required minLength={1} maxLength={100} /></>}
        <label htmlFor="auth-email">E-Mail</label><input id="auth-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label htmlFor="auth-password">Passwort</label><input id="auth-password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
        <button type="submit" disabled={busy || !email || !password || (mode === "signup" && !name)}>{busy ? "Bitte warten …" : mode === "signup" ? "Konto erstellen" : "Sicher anmelden"}</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <p className="muted" style={{ marginTop: 16 }}>Passwörter werden ausschließlich von Neon Managed Better Auth verarbeitet.</p>
    </>}
  </section></main>;
}
