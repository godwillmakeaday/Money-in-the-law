import Link from "next/link";
import type { Desk } from "@/lib/content/schema";
import { deskInfo } from "@/lib/site";
import { getByDesk, hrefFor } from "@/lib/content/repository";
import { ContentCard, SectionLabel, ZoneMarker } from "@/components/content-ui";

const deskThemes: Record<Desk, { thesis: string; question: string; subtopics: string[] }> = {
  practice: { thesis: "Professional judgment becomes economic value through trusted responsibility, clear scope and disciplined delivery.", question: "How does a lawyer turn competence into a durable service institution?", subtopics: ["Litigation economics", "Retainer systems", "Transactions", "Negotiation", "Preventive law", "Specialisation"] },
  "emerging-fields": { thesis: "A field emerges when new conduct meets unresolved duties, institutional risk and demand for accountable interpretation.", question: "Where is legal demand forming before the profession has named it?", subtopics: ["AI governance", "Data protection", "Fintech", "Climate and energy", "Biotechnology", "Platform regulation"] },
  "legal-businesses": { thesis: "Courts, firms and regulators depend on businesses that organise information, process, expertise and professional infrastructure.", question: "What can be built around legal work without confusing enterprise with legal practice?", subtopics: ["Publishing", "Research", "Litigation support", "Arbitration institutions", "Legal products", "Knowledge systems"] },
  "careers-beyond-practice": { thesis: "Legal formation can create value inside institutions even when the role does not involve conventional client representation.", question: "Where can legal judgment travel beyond the familiar practice path?", subtopics: ["Compliance", "Policy", "Regulation", "Legal operations", "Institution building", "Research"] },
  "law-firm-economics": { thesis: "A law firm must preserve professional independence while understanding price, cost, capacity, concentration and institutional memory.", question: "Why do some practices compound while others remain permanently busy and fragile?", subtopics: ["Pricing", "Profitability", "Retainers", "Client concentration", "Knowledge", "Succession"] },
  "law-created-markets": { thesis: "Rules create markets when they impose repeatable duties, allocate consequential risk or require proof that organisations have acted correctly.", question: "Which legal obligations produce durable, ethical and serviceable demand?", subtopics: ["Compliance", "Verification", "Licensing", "Data governance", "Public records", "Regulatory intelligence"] },
  reports: { thesis: "The legal economy needs methods, evidence and transparent uncertainty—not impressionistic rankings or income mythology.", question: "What would it take to measure the field responsibly?", subtopics: ["Market mapping", "Revenue models", "Access gaps", "Emerging fields", "Technology impact", "Jurisdiction studies"] },
};

export function DeskPage({ desk }: { desk: Desk }) {
  const info = deskInfo[desk];
  const theme = deskThemes[desk];
  const records = getByDesk(desk);
  const [featured, ...rest] = records;
  const siblingDesks = (Object.keys(deskInfo) as Desk[]).filter((item) => item !== desk).slice(0, 3);

  return (
    <main id="main-content">
      <header className={`desk-hero desk-hero-${desk}`}>
        <div className="shell desk-hero-grid">
          <div><p className="eyebrow">Money in the Law · Editorial desk</p><h1>{info.label}</h1><p className="desk-standfirst">{info.description}</p></div>
          <aside><span>The governing question</span><p>{theme.question}</p></aside>
        </div>
      </header>
      <section className="shell desk-thesis"><SectionLabel number="01">Desk thesis</SectionLabel><p>{theme.thesis}</p></section>
      {featured && <section className="shell desk-feature"><div className="section-heading-row"><SectionLabel number="02">Featured analysis</SectionLabel><Link className="text-link" href={`/search?q=${encodeURIComponent(info.label)}`}>Search this field →</Link></div><div className="desk-feature-grid"><div><ZoneMarker zone={featured.primaryZone} /><h2><Link href={hrefFor(featured)}>{featured.title}</Link></h2><p>{featured.standfirst}</p><Link className="button button-dark" href={hrefFor(featured)}>Read the analysis</Link></div><dl><div><dt>Primary zone</dt><dd>{featured.primaryZone.replaceAll("-", " ")}</dd></div><div><dt>Jurisdiction</dt><dd>{featured.jurisdictions.join(" · ")}</dd></div><div><dt>Classification</dt><dd>{featured.providerAccess.replaceAll("-", " ")}</dd></div><div><dt>Demand</dt><dd>{featured.recurringDemand} recurring potential</dd></div></dl></div></section>}
      <section className="shell desk-index"><div className="section-heading-row"><SectionLabel number="03">Desk index</SectionLabel><div><h2>Recent and foundational work</h2><p>{records.length} entries currently mapped in this desk.</p></div></div><div className="editorial-grid">{rest.map((record, index) => <ContentCard key={`${record.contentType}-${record.slug}`} record={record} variant={index === 0 ? "lead" : "grid"} />)}{rest.length === 0 && <div className="editorial-note"><h3>The desk has begun with one foundational entry.</h3><p>Expansion will follow verified research rather than empty publishing volume.</p></div>}</div></section>
      <section className="desk-subtopics"><div className="shell"><SectionLabel number="04">Subtopics</SectionLabel><div className="subtopic-grid">{theme.subtopics.map((topic, index) => <Link key={topic} href={`/search?q=${encodeURIComponent(topic)}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{topic}</strong><i>↗</i></Link>)}</div></div></section>
      <section className="shell desk-explorer-callout"><div><p className="eyebrow">Move from reading to comparison</p><h2>Filter opportunities by qualification, buyer, jurisdiction, demand and economic model.</h2></div><Link className="button button-dark" href={`/opportunity-explorer?${desk === "practice" ? "access=lawyer-only" : `q=${encodeURIComponent(info.label)}`}`}>Open Opportunity Explorer</Link></section>
      <section className="shell related-desks"><SectionLabel number="05">Related desks</SectionLabel><div className="three-grid">{siblingDesks.map((item) => <Link href={`/${item}`} key={item}><span>{deskInfo[item].label}</span><p>{deskInfo[item].description}</p><i>Enter desk →</i></Link>)}</div></section>
    </main>
  );
}
