import type { ContentRecord } from "@/lib/content/schema";
import { deskInfo, siteConfig, zoneInfo } from "@/lib/site";
import { Breadcrumbs, MetadataList, RelatedContent, SectionLabel, ZoneMarker } from "@/components/content-ui";
import { MarkdownBody, TableOfContents } from "@/components/markdown-body";
import { NewsletterForm } from "@/components/newsletter-form";
import { JsonLd } from "@/components/json-ld";
import { Scorecard } from "@/components/scorecard";
import { OpportunityAnalysis } from "@/components/opportunity-analysis";

export function DetailPage({ record }: { record: ContentRecord }) {
  const href = `/${record.contentType === "article" ? "articles" : record.contentType === "opportunity" ? "opportunities" : "reports"}/${record.slug}`;
  const articleType = record.contentType === "report" ? "Report" : "Article";
  return (
    <main id="main-content">
      <header className={`detail-hero detail-hero-${record.contentType}`}>
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: deskInfo[record.desk].label, href: `/${record.desk}` }, { label: record.title }]} />
          <div className="detail-title-grid">
            <div><div className="detail-kicker"><ZoneMarker zone={record.primaryZone} /><span>{record.contentType === "opportunity" ? "Legal Opportunity Analysis" : deskInfo[record.desk].label}</span></div><h1>{record.title}</h1><p className="detail-standfirst">{record.standfirst}</p></div>
            <aside><span>Classification</span><strong>{record.providerAccess.replaceAll("-", " ")}</strong><span>Jurisdiction</span><strong>{record.jurisdictions.join(" · ")}</strong></aside>
          </div>
          <div className="byline"><span>By {record.author}</span><span>Published {formatDate(record.publishedAt)}</span><span>Updated {formatDate(record.updatedAt)}</span><span>{record.readingTime} min read</span></div>
        </div>
      </header>

      {record.contentType === "opportunity" ? <OpportunityBody record={record} /> : <EditorialBody record={record} />}

      <RelatedContent record={record} />
      <section className="article-newsletter"><div className="shell newsletter-grid"><div><SectionLabel>Continue the map</SectionLabel><h2>See the opportunities <em>law creates.</em></h2><p>Join the briefing for new legal-economy analysis and opportunity profiles.</p></div><NewsletterForm /></div></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": articleType, headline: record.title, description: record.summary, datePublished: record.publishedAt, dateModified: record.updatedAt, author: { "@type": "Organization", name: record.author }, publisher: { "@type": "Organization", name: siteConfig.name }, mainEntityOfPage: `${siteConfig.url}${href}` }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: deskInfo[record.desk].label, item: `${siteConfig.url}/${record.desk}` }, { "@type": "ListItem", position: 3, name: record.title, item: `${siteConfig.url}${href}` }] }} />
    </main>
  );
}

function EditorialBody({ record }: { record: ContentRecord }) {
  return <div className="shell reading-layout"><aside><TableOfContents body={record.body} /><div className="classification-box"><span>Primary zone</span><strong>{zoneInfo[record.primaryZone].label}</strong><p>{zoneInfo[record.primaryZone].description}</p></div></aside><article className="reading-column"><MarkdownBody body={record.body} /><SourceSection record={record} /><div className="editorial-disclaimer"><strong>Editorial precision</strong><p>This analysis separates general interpretation from jurisdiction-specific legal advice. Verify current primary authority before relying on a legal proposition.</p></div></article></div>;
}

function OpportunityBody({ record }: { record: ContentRecord }) {
  return <><section className="shell opportunity-overview"><div><SectionLabel number="01">Field at a glance</SectionLabel><h2>The economic structure of the opportunity</h2><p>{record.summary}</p></div><MetadataList record={record} /></section><div className="shell"><Scorecard record={record} /></div><div className="shell"><OpportunityAnalysis record={record} /></div><section className="shell opportunity-context"><div><SectionLabel number="15">Editorial context</SectionLabel><MarkdownBody body={record.body} /></div><SourceSection record={record} /></section><div className="shell opportunity-ethics"><strong>Professional boundary</strong><p>Commercial opportunity does not authorise restricted legal work. Confirm current professional, licensing and sector rules in the relevant jurisdiction before entering the field.</p></div></>;
}

function SourceSection({ record }: { record: ContentRecord }) {
  return <section className="source-section"><h2>Sources and regulatory references</h2>{record.sources.length ? <ul>{record.sources.map((source) => <li key={source}>{source}</li>)}</ul> : <p>This conceptual page makes no uncited claim to a specific statute, case, market size or income figure. Jurisdiction-specific authority must be verified before publication of a legal proposition or client use.</p>}</section>;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
