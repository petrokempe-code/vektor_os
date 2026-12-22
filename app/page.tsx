import { products } from "../src/lib/products.js";
import { summarizePortfolio } from "../src/lib/portfolio.js";

const summary = summarizePortfolio(products);

const statusLabel: Record<string, string> = {
  active: "Aktiv",
  planned: "Geplant",
  paused: "Pausiert"
};

export default function Home() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">V</span><span>VEKTOR <small>OPERATING SYSTEM</small></span></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item selected" href="#overview">◫ <span>Übersicht</span></a>
        <a className="nav-item" href="#products">◇ <span>Produkte</span></a>
        <a className="nav-item" href="#roadmap">⌁ <span>Roadmap</span></a>
        <a className="nav-item" href="#metrics">▥ <span>Finanzen & KPIs</span></a>
        <div className="sidebar-bottom"><span className="online-dot" /> System bereit <small>Version 0.1.0</small></div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar"><div><span className="eyebrow">VENTURE WORKSPACE</span><h1>Portfolio-Übersicht</h1></div><div className="top-status"><span className="online-dot" /> Alle Systeme vorbereitet</div></header>
        <section className="welcome">
          <div><span className="eyebrow light">ZENTRALE STEUERUNG</span><h2>Ideen werden zu<br /><em>Unternehmen.</em></h2><p>Ein Arbeitsbereich für Strategie, Produktentwicklung und Wachstum.</p></div>
          <div className="welcome-symbol">V<span>OS</span></div>
        </section>

        <div className="section-heading"><div><span className="eyebrow">LIVE-KENNZAHLEN</span><h2>Portfolio-Status</h2></div><span className="muted">Initialer Projektstand</span></div>
        <div className="metrics" id="metrics">
          <article className="metric-card"><span>Produkte gesamt</span><strong>{summary.totalProducts}</strong><small>Portfolio-Module angelegt</small></article>
          <article className="metric-card"><span>Aktive Module</span><strong>{summary.activeProducts}</strong><small>In der ersten Ausbaustufe</small></article>
          <article className="metric-card"><span>Geplant</span><strong>{summary.plannedProducts}</strong><small>Für kommende Releases</small></article>
          <article className="metric-card"><span>Monatsumsatz</span><strong>€{summary.monthlyRevenue.toLocaleString("de-DE")}</strong><small>Wird später mit Zahlungsdaten verbunden</small></article>
        </div>

        <div className="section-heading product-heading" id="products"><div><span className="eyebrow">UNTERNEHMENSPORTFOLIO</span><h2>Deine fünf Geschäftsbereiche</h2></div><span className="muted">Hybridarchitektur · gemeinsame Infrastruktur</span></div>
        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-top"><span className="product-number">0{index + 1}</span><span className={`status status-${product.status}`}>{statusLabel[product.status]}</span></div>
              <h3>{product.name}</h3><p>{product.description}</p>
              <div className="card-footer"><span>MODUL {String(index + 1).padStart(2, "0")}</span><span>→</span></div>
            </article>
          ))}
        </div>

        <section className="roadmap" id="roadmap"><div><span className="eyebrow">NÄCHSTE SCHRITTE</span><h2>Entwicklungs-Roadmap</h2></div><ol><li className="done"><span>01</span><div><b>Repository & Grundstruktur</b><small>GitHub-Projekt und Dashboard-Basis</small></div><label>ANGELEGT</label></li><li className="current"><span>02</span><div><b>Product Manager AI</b><small>Vision, Backlog, Roadmap und Aufgabensteuerung</small></div><label>ALS NÄCHSTES</label></li><li><span>03</span><div><b>Automatisierte Qualitätssicherung</b><small>Tests, TypeScript und CI-Workflows</small></div><label>GEPLANT</label></li></ol></section>
        <footer>VEKTOR OS <span>·</span> BUILD 0.1.0 <span>·</span> MADE FOR EXECUTION</footer>
      </section>
    </main>
  );
}
