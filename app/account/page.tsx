import { redirect } from "next/navigation";
import { auth } from "@/src/lib/auth/server";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const { data, error } = await auth.getSession();
  if (error || !data?.user) redirect("/auth");
  return <main className="shell"><section className="main-panel" style={{ maxWidth: 680, margin: "8vh auto", width: "100%" }}>
    <span className="eyebrow">GESCHÜTZTER BEREICH</span><h1>Mein Konto</h1>
    <p>Angemeldet als <strong>{data.user.name || data.user.email}</strong></p><p className="muted">Benutzer-ID: {data.user.id}</p>
  </section></main>;
}
