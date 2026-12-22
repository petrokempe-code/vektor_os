"use client";

import { useEffect, useMemo, useState } from "react";

type Milestone = {
  id: string;
  title: string;
  description: string;
  dueDate: string | null;
  completedAt: string | null;
  product: { id: string; name: string };
};

type Filter = "all" | "open" | "completed";

export default function MilestoneBoard() {
  const [items, setItems] = useState<Milestone[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/milestones", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          if (response.status === 503) {
            throw new Error("Datenbank noch nicht verbunden. Die Roadmap-API ist bereit, benötigt aber DATABASE_URL und das Prisma-Schema.");
          }
          throw new Error("Roadmap konnte nicht geladen werden (HTTP " + response.status + ").");
        }
        const payload = await response.json();
        if (!Array.isArray(payload.data)) throw new Error("Die Roadmap-Antwort hat ein ungültiges Format.");
        setItems(payload.data);
        setError("");
      } catch (cause) {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Unbekannter Ladefehler.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  const visibleItems = useMemo(() => {
    return items
      .filter(item => filter === "all" || (filter === "completed" ? Boolean(item.completedAt) : !item.completedAt))
      .slice()
      .sort((a, b) => {
        if (!a.dueDate) return b.dueDate ? 1 : a.title.localeCompare(b.title, "de");
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
  }, [items, filter]);

  return (
    <section className="milestone-board" aria-labelledby="milestone-heading">
      <div className="milestone-heading">
        <div><span className="eyebrow">DATENBANK-ROADMAP</span><h2 id="milestone-heading">Projekt-Meilensteine</h2></div>
        <label className="milestone-filter">Ansicht
          <select value={filter} onChange={event => setFilter(event.target.value as Filter)}>
            <option value="all">Alle</option>
            <option value="open">Offen</option>
            <option value="completed">Erledigt</option>
          </select>
        </label>
      </div>
      {loading ? <p className="milestone-message" role="status">Meilensteine werden geladen …</p> : null}
      {!loading && error ? <div className="milestone-alert" role="status"><b>Roadmap derzeit nicht verfügbar</b><p>{error}</p></div> : null}
      {!loading && !error && visibleItems.length === 0 ? <p className="milestone-message">Für diese Ansicht sind noch keine Meilensteine hinterlegt.</p> : null}
      {!loading && !error && visibleItems.length > 0 ? (
        <div className="milestone-list">
          {visibleItems.map(item => (
            <article className="milestone-item" key={item.id}>
              <span className={item.completedAt ? "milestone-indicator complete" : "milestone-indicator"} />
              <div className="milestone-copy"><b>{item.title}</b><small>{item.product.name}{item.description ? " · " + item.description : ""}</small></div>
              <span className={item.completedAt ? "milestone-state complete" : "milestone-state"}>{item.completedAt ? "ERLEDIGT" : "OFFEN"}</span>
              <time dateTime={item.dueDate ?? undefined}>{item.dueDate ? new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(item.dueDate)) : "Ohne Termin"}</time>
            </article>
          ))}
        </div>
      ) : null}
      <p className="milestone-footnote">Die Anzeige lädt echte Meilensteine aus PostgreSQL. Ohne konfigurierte Datenbank werden keine Beispieldaten als echte Projektfortschritte ausgegeben.</p>
    </section>
  );
}
