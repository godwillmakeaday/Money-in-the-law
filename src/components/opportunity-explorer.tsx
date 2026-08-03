"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef } from "react";
import type { ContentRecord } from "@/lib/content/schema";
import { zoneInfo } from "@/lib/site";

type FilterKey = "access" | "payer" | "demand" | "zone" | "practice" | "jurisdiction" | "revenue" | "difficulty" | "stage" | "qualification" | "recurring" | "technology" | "mode";

const labels: Record<FilterKey, string> = {
  access: "Who Can Enter?", payer: "Who Pays?", demand: "What Creates Demand?", zone: "Opportunity Zone",
  practice: "Practice Area", jurisdiction: "Jurisdiction", revenue: "Revenue Type", difficulty: "Entry Difficulty",
  stage: "Market Stage", qualification: "Professional Qualification", recurring: "Recurring Demand", technology: "Technology Impact",
  mode: "Litigation / Non-Litigation",
};

export function OpportunityExplorer({ records }: { records: ContentRecord[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.replace(`${pathname}${params.size ? `?${params}` : ""}`, { scroll: false });
  };

  const options = useMemo(() => ({
    access: unique(records.map((r) => r.providerAccess)),
    payer: unique(records.map((r) => r.whoPays)),
    demand: unique(records.map((r) => r.demandDriver)),
    zone: unique(records.map((r) => r.primaryZone)),
    practice: unique(records.flatMap((r) => r.practiceAreas)),
    jurisdiction: unique(records.flatMap((r) => r.jurisdictions)),
    revenue: unique(records.flatMap((r) => r.incomeModels)),
    difficulty: unique(records.map((r) => r.entryDifficulty)),
    stage: unique(records.map((r) => r.marketStage)),
    qualification: ["Lawyer-only or lawyer-led", "Open or lawyer-preferred"],
    recurring: unique(records.map((r) => r.recurringDemand)),
    technology: unique(records.map((r) => r.technologyImpact)),
    mode: unique(records.map((r) => r.litigationMode)),
  }), [records]);

  const filtered = useMemo(() => {
    const q = (searchParams.get("q") ?? "").toLowerCase();
    const has = (key: FilterKey, condition: (record: ContentRecord, value: string) => boolean, record: ContentRecord) => {
      const value = searchParams.get(key);
      return !value || condition(record, value);
    };
    const result = records.filter((record) => {
      const text = `${record.title} ${record.summary} ${record.practiceAreas.join(" ")} ${record.industries.join(" ")}`.toLowerCase();
      return (!q || text.includes(q))
        && has("access", (r, v) => r.providerAccess === v, record)
        && has("payer", (r, v) => r.whoPays === v, record)
        && has("demand", (r, v) => r.demandDriver === v, record)
        && has("zone", (r, v) => r.primaryZone === v, record)
        && has("practice", (r, v) => r.practiceAreas.includes(v), record)
        && has("jurisdiction", (r, v) => r.jurisdictions.includes(v), record)
        && has("revenue", (r, v) => r.incomeModels.includes(v as ContentRecord["incomeModels"][number]), record)
        && has("difficulty", (r, v) => r.entryDifficulty === v, record)
        && has("stage", (r, v) => r.marketStage === v, record)
        && has("qualification", (r, v) => v.startsWith("Lawyer-only") ? ["lawyer-only", "lawyer-led"].includes(r.providerAccess) : ["lawyer-preferred", "open-qualified-non-lawyers"].includes(r.providerAccess), record)
        && has("recurring", (r, v) => r.recurringDemand === v, record)
        && has("technology", (r, v) => r.technologyImpact === v, record)
        && has("mode", (r, v) => r.litigationMode === v, record);
    });
    const order = searchParams.get("sort") ?? "relevance";
    return result.sort((a, b) => {
      if (order === "newest") return b.publishedAt.localeCompare(a.publishedAt);
      if (order === "difficulty") return level(a.entryDifficulty) - level(b.entryDifficulty);
      if (order === "recurring") return level(b.recurringDemand) - level(a.recurringDemand);
      if (order === "growth") return (b.futureGrowthScore ?? 0) - (a.futureGrowthScore ?? 0);
      return (b.demandScore ?? 0) + (b.futureGrowthScore ?? 0) - (a.demandScore ?? 0) - (a.futureGrowthScore ?? 0);
    });
  }, [records, searchParams]);

  const active = Array.from(searchParams.entries()).filter(([key, value]) => value && key !== "sort" && key !== "q");

  const controls = (prefix: string) => <FilterControls prefix={prefix} options={options} searchParams={searchParams} setParam={setParam} />;

  return (
    <div className="explorer-layout">
      <aside className="filter-sidebar" aria-label="Opportunity filters">
        <div className="filter-heading"><h2>Refine the field</h2><button onClick={() => router.replace(pathname)}>Clear all</button></div>
        {controls("desktop")}
      </aside>
      <main className="explorer-results">
        <div className="explorer-toolbar">
          <div><button className="mobile-filter-button" type="button" onClick={() => dialog.current?.showModal()}>Filters {active.length ? `(${active.length})` : ""}</button><p aria-live="polite"><strong>{filtered.length}</strong> opportunities mapped</p></div>
          <label>Sort by<select value={searchParams.get("sort") ?? "relevance"} onChange={(e) => setParam("sort", e.target.value)}><option value="relevance">Editorial relevance</option><option value="newest">Newest</option><option value="difficulty">Easiest entry</option><option value="recurring">Recurring demand</option><option value="growth">Future growth</option></select></label>
        </div>
        {active.length > 0 && <div className="active-filters" aria-label="Active filters">{active.map(([key, value]) => <button key={key} onClick={() => setParam(key, "")}><span>{labels[key as FilterKey] ?? key}:</span> {pretty(value)} ×</button>)}<button className="clear-filter" onClick={() => router.replace(pathname)}>Clear all</button></div>}
        <div className="explorer-list">
          {filtered.map((record, index) => (
            <article className="explorer-card" key={record.slug}>
              <div className="explorer-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="explorer-card-main">
                <div className="card-kicker"><span>{zoneInfo[record.primaryZone].short}</span><span>{record.marketStage}</span></div>
                <h2><Link href={`/opportunities/${record.slug}`}>{record.title}</Link></h2><p>{record.summary}</p>
                <dl><div><dt>Who can enter</dt><dd>{pretty(record.providerAccess)}</dd></div><div><dt>Who pays</dt><dd>{record.whoPays}</dd></div><div><dt>Income</dt><dd>{record.incomeModels.join(" · ")}</dd></div><div><dt>Entry</dt><dd>{record.entryDifficulty}</dd></div></dl>
              </div>
              <div className="explorer-score"><strong>{record.futureGrowthScore}</strong><span>/5 future</span><Link href={`/opportunities/${record.slug}`}>Full analysis →</Link></div>
            </article>
          ))}
          {!filtered.length && <div className="empty-state"><p className="eyebrow">No exact match</p><h2>The field may be narrower than the filters suggest.</h2><p>Remove one or more filters, or search the full publication for an adjacent opportunity.</p><button className="button button-dark" onClick={() => router.replace(pathname)}>Clear all filters</button></div>}
        </div>
      </main>
      <dialog className="filter-dialog" ref={dialog} aria-label="Opportunity filters">
        <div className="filter-dialog-head"><h2>Refine the field</h2><button onClick={() => dialog.current?.close()}>Close</button></div>
        {controls("mobile")}
        <button className="button button-dark" type="button" onClick={() => dialog.current?.close()}>Show {filtered.length} results</button>
      </dialog>
    </div>
  );
}

function FilterControls({ prefix, options, searchParams, setParam }: { prefix: string; options: Record<FilterKey, string[]>; searchParams: URLSearchParams; setParam: (key: string, value: string) => void }) {
  return <div className="filter-groups">{(Object.keys(labels) as FilterKey[]).map((key) => <label key={key} htmlFor={`${prefix}-${key}`}><span>{labels[key]}</span><select id={`${prefix}-${key}`} value={searchParams.get(key) ?? ""} onChange={(e) => setParam(key, e.target.value)}><option value="">All</option>{options[key].map((option) => <option key={option} value={option}>{key === "zone" ? zoneInfo[option as keyof typeof zoneInfo]?.label : pretty(option)}</option>)}</select></label>)}</div>;
}

function unique(values: string[]) { return Array.from(new Set(values)).sort(); }
function pretty(value: string) { return value.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()); }
function level(value: string) { return ["Low", "Moderate", "High", "Very high"].indexOf(value); }
