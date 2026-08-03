import Link from "next/link";
import { LegalEconomyMap } from "@/components/legal-economy-map";
import { NewsletterForm } from "@/components/newsletter-form";
import { ContentCard, SectionLabel, ZoneMarker, MetadataList } from "@/components/content-ui";
import { getAllContent, getByDesk, getByType, getContent, hrefFor } from "@/lib/content/repository";
import { zoneInfo } from "@/lib/site";
import type { Zone } from "@/lib/content/schema";

const zones: Zone[] = ["practising-law", "around-law", "because-law-exists"];
const emergingFields = ["AI governance", "Data protection", "Climate & energy", "Fintech regulation", "Digital assets", "Sports & entertainment", "Biotechnology", "Cybersecurity", "Platform regulation"];

export default function HomePage() {
  const all = getAllContent();
  const opportunities = getByType("opportunity");
  const featured = getContent("opportunity", "data-protection-obligations")!;
  const firmEconomics = getByDesk("law-firm-economics");
  const careers = getByDesk("careers-beyond-practice");
  const publishedReports = getByType("report");

  return (
    <main id="main-content">
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span>Issue 001</span>The legal economy, mapped</p>
          <h1>The legal profession is only one part of the <em>legal economy.</em></h1>
          <p className="hero-deck">Money in the Law maps the careers, services, businesses, technologies and institutions created within and around legal systems.</p>
          <div className="button-row"><Link className="button button-dark" href="/opportunity-explorer">Explore the Legal Economy</Link><Link className="text-link" href="/emerging-fields">Discover Opportunity Fields <span>↗</span></Link></div>
        </div>
        <LegalEconomyMap />
      </section>

      <section className="proposition-section shell">
        <SectionLabel number="01">The founding proposition</SectionLabel>
        <div className="proposition-grid">
          <div className="proposition-lines"><p>Every legal obligation creates <em>work.</em></p><p>Every uncertainty creates a need for <em>interpretation.</em></p><p>Every right creates a need for <em>protection, administration or exchange.</em></p></div>
          <div><p>Most accounts of legal opportunity begin and end with professional practice. This publication studies a larger field.</p><p>Law is simultaneously a profession, an industry, public infrastructure and a creator of markets. The task is to identify those markets without confusing possibility with guaranteed income—or commercial value with ethical permission.</p><Link className="text-link" href="/articles/legal-profession-not-whole-legal-economy">Read the founding essay →</Link></div>
        </div>
      </section>

      <section className="zones-section">
        <div className="shell">
          <div className="section-heading-row"><SectionLabel number="02">Three opportunity zones</SectionLabel><div><h2>One legal system.<br/><em>Three economic fields.</em></h2><p>Each field has a different provider, buyer, ethical boundary and route to scale.</p></div></div>
          <div className="zone-features">
            {zones.map((zone, index) => {
              const count = all.filter((record) => record.primaryZone === zone).length;
              const examples = all.filter((record) => record.primaryZone === zone).flatMap((record) => record.practiceAreas).filter((item, i, list) => list.indexOf(item) === i).slice(0, 4);
              return <article className={`zone-feature zone-feature-${index + 1}`} key={zone}><div><span className="zone-number">0{index + 1}</span><ZoneMarker zone={zone} verbose /></div><h3>{index === 0 ? "Practising Law" : index === 1 ? "Around the Law" : "Because Law Exists"}</h3><p>{zoneInfo[zone].description}</p><ul>{examples.map((example) => <li key={example}>{example}</li>)}</ul><div className="zone-feature-base"><span>{count} indexed analyses</span><Link href={`/zones/${zone}`}>Enter zone →</Link></div></article>;
            })}
          </div>
        </div>
      </section>

      <section className="featured-analysis shell">
        <div className="section-heading-row"><SectionLabel number="03">Featured opportunity analysis</SectionLabel><Link className="text-link" href="/opportunity-explorer">Open the full explorer →</Link></div>
        <div className="featured-analysis-grid">
          <div className="feature-title"><ZoneMarker zone={featured.primaryZone} /><h2><Link href={hrefFor(featured)}>Data Protection Compliance:<br/><em>From regulation to recurring legal demand</em></Link></h2><p>{featured.standfirst}</p><Link className="button button-dark" href={hrefFor(featured)}>Read the complete analysis</Link></div>
          <div><MetadataList record={featured} /><div className="outlook-note"><span>Future outlook</span><p>{featured.futureOutlook}</p></div></div>
        </div>
      </section>

      <section className="intelligence-section shell">
        <div className="section-heading-row"><SectionLabel number="04">Opportunity intelligence</SectionLabel><div><h2>Fields worth examining</h2><p>Editorial assessments organised by legal trigger, client, qualification, income model and risk.</p></div></div>
        <div className="editorial-grid">{opportunities.slice(0, 6).map((record, index) => <ContentCard key={record.slug} record={record} variant={index === 0 ? "lead" : "grid"} />)}</div>
      </section>

      <section className="emerging-section">
        <div className="shell emerging-grid">
          <div><SectionLabel number="05">Emerging fields</SectionLabel><h2>Where the legal economy is <em>expanding</em></h2><p>Technology, public risk and regulatory change are creating fields before professional categories have fully settled.</p><Link className="button button-light" href="/emerging-fields">Enter the Emerging Fields desk</Link></div>
          <ol>{emergingFields.map((field, index) => <li key={field}><span>{String(index + 1).padStart(2, "0")}</span><Link href={`/search?q=${encodeURIComponent(field)}`}>{field}</Link><i>↗</i></li>)}</ol>
        </div>
      </section>

      <section className="firm-economics-section">
        <div className="shell">
          <SectionLabel number="06">Law-firm economics</SectionLabel>
          <div className="firm-economics-title"><h2>A law firm is both a professional institution and an <em>economic system.</em></h2><p>Pricing · Retainers · Profitability · Client concentration · Specialisation · Operations · Succession · Knowledge · Technology · Ethics</p></div>
          <div className="dark-card-grid">{firmEconomics.map((record) => <article key={record.slug}><span>{record.readingTime} min analysis</span><h3><Link href={hrefFor(record)}>{record.title}</Link></h3><p>{record.summary}</p><Link href={hrefFor(record)}>Read analysis →</Link></article>)}</div>
        </div>
      </section>

      <section className="careers-section shell">
        <div className="careers-statement"><SectionLabel number="07">Careers beyond practice</SectionLabel><blockquote>“Leaving conventional practice does not necessarily mean leaving the <em>legal economy.</em>”</blockquote><p>Legal formation travels into compliance, policy, legal operations, publishing, research, regulation, recruitment, mediation, diplomacy, technology and institutional administration.</p><Link className="text-link" href="/careers-beyond-practice">Map the career pathways →</Link></div>
        <div className="career-index">{careers.map((record) => <ContentCard record={record} variant="compact" key={record.slug} />)}<div className="career-list"><span>Also in this desk</span><p>Policy · Legal operations · Regulation · Mediation · Diplomacy · Publishing · Institutional administration</p></div></div>
      </section>

      <section className="reports-section">
        <div className="shell">
          <div className="section-heading-row"><SectionLabel number="08">Reports and research</SectionLabel><div><p className="institute-mark">The Legal Economy Institute</p><h2>Building the evidence base for a field still being named.</h2></div></div>
          <div className="reports-grid">
            {publishedReports.map((report) => <article className="published-report" key={report.slug}><span>Published research note</span><h3><Link href={hrefFor(report)}>{report.title}</Link></h3><p>{report.summary}</p><Link href={hrefFor(report)}>Read the report →</Link></article>)}
            <div className="report-concepts"><p>Proposed research programme</p>{["State of the Legal Economy", "Emerging Legal Opportunity Index", "Law-Firm Revenue Models Report", "Legal Services Access and Market Gaps", "Technology and the Future of Legal Work"].map((title, i) => <div key={title}><span>{String(i + 1).padStart(2, "0")}</span><strong>{title}</strong><small>Concept — not yet published</small></div>)}</div>
          </div>
        </div>
      </section>

      <section className="newsletter-section" id="newsletter">
        <div className="shell newsletter-grid"><div><SectionLabel number="09">The Money in the Law briefing</SectionLabel><h2>See the opportunities <em>law creates.</em></h2><p>A restrained briefing on legal work, law-created markets, professional economics and emerging fields. No income hype.</p></div><NewsletterForm /></div>
      </section>

      <section className="closing-statement shell"><span aria-hidden="true">§</span><p>To discover the money in law, one must learn to see law not only as rules and cases, but as a system that continually creates <em>work, value and enterprise.</em></p></section>
    </main>
  );
}
