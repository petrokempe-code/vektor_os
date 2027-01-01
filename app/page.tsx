import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isAuthorizedAdmin } from "../src/lib/admin-auth";
import { products } from "../src/lib/products.js";
import { summarizePortfolio } from "../src/lib/portfolio.js";
import { rankBacklog } from "../src/lib/product-manager.js";
import { loadDashboardProducts } from "../src/lib/dashboard-data.js";
import { prisma } from "../src/lib/db";
import MilestoneBoard from "./milestone-board";

export const dynamic = "force-dynamic";

const backlog = rankBacklog([
  { id: "vision", title: "Produktvision und Zielkunden festlegen", impact: 10, confidence: 9, effort: 3, status: "todo" },
  { id: "backlog", title: "Anforderungen und priorisiertes Backlog pflegen", impact: 9, confidence: 9, effort: 4, status: "todo" },
  { id: "roadmap", title: "Release-Roadmap mit Meilensteinen erstellen", impact: 8, confidence: 8, effort: 4, status: "doing" },
  { id: "metrics", title: "Produkt-KPIs und Feedback erfassen", impact: 8, confidence: 7, effort: 5, status: "todo" }
]);

const statusLabel: Record<string, string> = {
  active: "Aktiv",
  planned: "Geplant",
  paused: "Pausiert"
};

export default async function Home() {
  const tokenConfigured = Boolean(process.env.VEKTOR_ADMIN_TOKEN);
  if (tokenConfigured) {
    const cookieStore = await cookies();
    const session = cookieStore.get("vektor_admin_session")?.value;
    let authorized = false;
    try {
      authorized = Boolean(session) && isAuthorizedAdmin(`Bearer ${decodeURIComponent(session ?? "")}`);
    } catch {
      authorized = false;
    }
    if (!authorized) redirect("/login");
  }

  const dashboard = await loadDashboardProducts({
    fallbackProducts: products,
    findMany: () => {
      if (!tokenConfigured) throw new Error("Admin-Token nicht konfiguriert; lokale Vorschau aktiv.");
      return prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      include: { _count: { select: { tasks: true, milestones: true } } }
      });
    }
  });
  const dashboardProducts = dashboard.products;
  const summary = summarizePortfolio(dashboardProducts);

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">V</span><span>VEKTOR <small>OPERATING SYSTEM</small></span></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item selected" href="#overview">◫ <span>Übersicht</span></a>
        <a className="nav-item" href="#products">◇ <span>Produkte</span></a>
        <a className="nav-item" href="#product-manager">◎ <span>Product Manager</span></a>
        <a className="nav-item" href="#roadmap">⌁ <span>Roadmap</span></a>
        <a className="nav-item" href="#metrics">▥ <span>Finanzen & KPIs</span></a>
        <div className="sidebar-bottom"><span className="online-dot" /> System bereit <small>Version 0.1.0</small></div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar"><div><span className="eyebrow">VENTURE WORKSPACE</span><h1>Portfolio-Übersicht</h1></div><div className="top-status"><span className="online-dot" /> {dashboard.source === "database" ? "PostgreSQL verbunden" : "Lokale Vorschau"}</div></header>
        {dashboard.error ? <p className="muted" role="status">{dashboard.error}</p> : null}
        <section className="welcome">
          <div><span className="eyebrow light">ZENTRALE STEUERUNG</span><h2>Ideen werden zu<br /><em>Unternehmen.</em></h2><p>Ein Arbeitsbereich für Strategie, Produktentwicklung und Wachstum.</p></div>
          <div className="welcome-symbol">V<span>OS</span></div>
        </section>

        <div className="section-heading"><div><span className="eyebrow">PORTFOLIO-KENNZAHLEN</span><h2>Portfolio-Status</h2></div><span className="muted">{dashboard.source === "database" ? "Live aus PostgreSQL" : "Lokale Startdaten"}</span></div>
        <div className="metrics" id="metrics">
          <article className="metric-card"><span>Produkte gesamt</span><strong>{summary.totalProducts}</strong><small>Portfolio-Module angelegt</small></article>
          <article className="metric-card"><span>Aktive Module</span><strong>{summary.activeProducts}</strong><small>In der ersten Ausbaustufe</small></article>
          <article className="metric-card"><span>Geplant</span><strong>{summary.plannedProducts}</strong><small>Für kommende Releases</small></article>
          <article className="metric-card"><span>Monatsumsatz</span><strong>€{summary.monthlyRevenue.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong><small>{dashboard.source === "database" ? "Persistierte Produktumsätze" : "Noch keine echten Umsatzdaten"}</small></article>
        </div>

        <div className="section-heading product-heading" id="products"><div><span className="eyebrow">UNTERNEHMENSPORTFOLIO</span><h2>Deine fünf Geschäftsbereiche</h2></div><span className="muted">Hybridarchitektur · gemeinsame Infrastruktur</span></div>
        <div className="product-grid">
          {dashboardProducts.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-top"><span className="product-number">0{index + 1}</span><span className={`status status-${product.status}`}>{statusLabel[product.status] ?? product.status}</span></div>
              <h3>{product.name}</h3><p>{product.description}</p>
              <div className="card-footer"><span>{dashboard.source === "database" ? `${product.taskCount ?? 0} AUFGABEN · ${product.milestoneCount ?? 0} MEILENSTEINE` : `MODUL ${String(index + 1).padStart(2, "0")}`}</span><span>→</span></div>
            </article>
          ))}
          {dashboardProducts.length === 0 ? <p className="muted">Noch keine Produkte in PostgreSQL angelegt. Führe einmalig npm run db:seed aus.</p> : null}
        </div>

        <section className="pm-workspace" id="product-manager">
          <div className="section-heading"><div><span className="eyebrow">PRODUCT MANAGER AI</span><h2>Produktsteuerung</h2></div><span className="muted">ICE-Priorisierung · Impact × Confidence ÷ Effort</span></div>
          <div className="pm-overview">
            <article><span className="eyebrow">PRODUKTVISION</span><h3>Ein Betriebssystem, das aus Ideen validierte und steuerbare digitale Produkte macht.</h3><p>Leitprinzip: erst Nutzerproblem und Nachfrage validieren, dann bauen, messen und iterieren.</p></article>
            <article className="pm-focus"><span className="eyebrow">AKTUELLER FOKUS</span><strong>Product Manager AI</strong><p>Backlog strukturieren, Nutzen priorisieren und Umsetzung in überprüfbare Meilensteine zerlegen.</p><span className="focus-tag">SPRINT 01 · FOUNDATION</span></article>
          </div>
          <div className="backlog">
            <div className="backlog-title"><div><span className="eyebrow">PRIORISIERTES BACKLOG</span><h3>Nächste Produktaufgaben</h3></div><span className="muted">{backlog.length} Aufgaben</span></div>
            {backlog.map((item, index) => <div className="backlog-row" key={item.id}><span className="backlog-rank">{String(index + 1).padStart(2, "0")}</span><div className="backlog-task"><b>{item.title}</b><small>Impact {item.impact}/10 · Sicherheit {item.confidence}/10 · Aufwand {item.effort}</small></div><strong className="ice-score">{item.score.toFixed(1)}<small>ICE</small></strong><span className={`task-status task-${item.status}`}>{item.status === "doing" ? "IN ARBEIT" : item.status === "done" ? "ERLEDIGT" : "OFFEN"}</span></div>)}
          </div>
        </section>

        <MilestoneBoard />

        <section className="roadmap" id="roadmap"><div><span className="eyebrow">NÄCHSTE SCHRITTE</span><h2>Entwicklungs-Roadmap</h2></div><ol><li className="done"><span>01</span><div><b>Repository & Grundstruktur</b><small>GitHub-Projekt und Dashboard-Basis</small></div><label>ANGELEGT</label></li><li className="done"><span>02</span><div><b>Product Manager AI</b><small>ICE-Priorisierung und Backlog-Logik mit Tests</small></div><label>IMPLEMENTIERT</label></li><li className="done"><span>03</span><div><b>Vier weitere Fachmodule</b><small>Market Intelligence, Business Builder, Marketing und Finance – Kernlogik mit Tests</small></div><label>IMPLEMENTIERT</label></li><li className="current"><span>04</span><div><b>Geschützte Datenverwaltung</b><small>PostgreSQL-Anbindung, Admin-Token und produktive Bereitstellung</small></div><label>IN ARBEIT</label></li></ol></section>
        <footer>VEKTOR OS <span>·</span> BUILD 0.5.0 <span>·</span> MADE FOR EXECUTION</footer>
      </section>
    </main>
  );
}
