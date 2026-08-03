import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel, ZoneMarker } from "@/components/content-ui";
import { hrefFor, searchContent } from "@/lib/content/repository";

export const metadata: Metadata = { title: "Search", description: "Search Money in the Law across opportunities, articles, desks, practice areas and jurisdictions.", alternates: { canonical: "/search" } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = query ? searchContent(query) : [];
  return <main id="main-content"><header className="search-hero"><div className="shell"><SectionLabel>Publication search</SectionLabel><h1>Search the legal economy</h1><form action="/search" role="search"><label className="sr-only" htmlFor="search-page-query">Search articles and opportunities</label><input id="search-page-query" name="q" type="search" defaultValue={query} placeholder="Try ‘data protection’, ‘pricing’ or ‘Nigeria’" autoFocus /><button className="button button-gold" type="submit">Search</button></form></div></header><section className="shell search-results">{query ? <><div className="search-summary"><p><strong>{results.length}</strong> results for “{query}”</p><Link href="/opportunity-explorer">Filter opportunities instead →</Link></div>{results.length ? <div>{results.map((record, index) => <article key={`${record.contentType}-${record.slug}`}><span className="result-number">{String(index + 1).padStart(2, "0")}</span><div><div className="card-kicker"><ZoneMarker zone={record.primaryZone} /><span>{record.contentType}</span></div><h2><Link href={hrefFor(record)}><Highlight text={record.title} query={query} /></Link></h2><p><Highlight text={record.summary} query={query} /></p><dl><div><dt>Desk</dt><dd>{record.desk.replaceAll("-", " ")}</dd></div><div><dt>Jurisdiction</dt><dd>{record.jurisdictions.join(" · ")}</dd></div></dl></div></article>)}</div> : <div className="empty-state"><p className="eyebrow">No exact result</p><h2>The current map does not contain that phrase.</h2><p>Try a broader legal field, jurisdiction, client problem or opportunity zone.</p><Link className="button button-dark" href="/opportunity-explorer">Browse all opportunities</Link></div>}</> : <div className="search-start"><h2>Search across the full system.</h2><p>Titles, summaries, article text, opportunity profiles, desks, zones, practice areas, industries and jurisdictions are indexed.</p><div>{["Data protection", "Law-firm economics", "Legal research", "Compliance careers", "Nigeria"].map((term) => <Link key={term} href={`/search?q=${encodeURIComponent(term)}`}>{term} ↗</Link>)}</div></div>}</section></main>;
}

function Highlight({ text, query }: { text: string; query: string }) {
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return <>{parts.map((part, index) => part.toLowerCase() === query.toLowerCase() ? <mark key={`${part}-${index}`}>{part}</mark> : part)}</>;
}
