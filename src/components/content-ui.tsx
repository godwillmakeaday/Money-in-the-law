import Link from "next/link";
import type { ContentRecord, Zone } from "@/lib/content/schema";
import { deskInfo, zoneInfo } from "@/lib/site";
import { getRelated, hrefFor } from "@/lib/content/repository";

export function SectionLabel({ children, number }: { children: React.ReactNode; number?: string }) {
  return <p className="section-label">{number && <span>{number}</span>}{children}</p>;
}

export function ZoneMarker({ zone, verbose = false }: { zone: Zone; verbose?: boolean }) {
  return <span className={`zone-marker zone-${zone}`}>{verbose ? zoneInfo[zone].label : zoneInfo[zone].short}</span>;
}

export function ContentCard({ record, variant = "grid" }: { record: ContentRecord; variant?: "lead" | "grid" | "compact" }) {
  return (
    <article className={`content-card content-card-${variant}`}>
      <div className="card-kicker"><ZoneMarker zone={record.primaryZone} /><span>{deskInfo[record.desk].label}</span></div>
      <h3><Link href={hrefFor(record)}>{record.title}</Link></h3>
      {variant !== "compact" && <p>{record.summary}</p>}
      <dl className="card-meta">
        <div><dt>Jurisdiction</dt><dd>{record.jurisdictions.join(" · ")}</dd></div>
        <div><dt>{record.contentType === "opportunity" ? "Entry" : "Read"}</dt><dd>{record.contentType === "opportunity" ? record.entryDifficulty : `${record.readingTime} min`}</dd></div>
      </dl>
    </article>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function MetadataList({ record }: { record: ContentRecord }) {
  const items = [
    ["Classification", record.providerAccess.replaceAll("-", " ")],
    ["Jurisdiction", record.jurisdictions.join(", ")],
    ["Income model", record.incomeModels.join(", ")],
    ["Market", record.marketStage],
    ["Recurring demand", record.recurringDemand],
    ["Technology impact", record.technologyImpact],
  ];
  return <dl className="metadata-list">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function RelatedContent({ record }: { record: ContentRecord }) {
  const related = getRelated(record);
  return (
    <section className="related-content" aria-labelledby="related-heading">
      <div className="section-heading-row"><SectionLabel number="R">Continue the inquiry</SectionLabel><h2 id="related-heading">Related analysis</h2></div>
      <div className="three-grid">{related.map((item) => <ContentCard key={`${item.contentType}-${item.slug}`} record={item} variant="compact" />)}</div>
    </section>
  );
}
