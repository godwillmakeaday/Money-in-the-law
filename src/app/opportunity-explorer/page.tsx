import type { Metadata } from "next";
import { Suspense } from "react";
import { OpportunityExplorer } from "@/components/opportunity-explorer";
import { SectionLabel } from "@/components/content-ui";
import { getByType } from "@/lib/content/repository";
import { JsonLd } from "@/components/json-ld";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Opportunity Explorer", description: "Compare legal-economy opportunities by qualification, buyer, jurisdiction, demand, income model and risk.", alternates: { canonical: "/opportunity-explorer" } };

export default function OpportunityExplorerPage() {
  const opportunities = getByType("opportunity");
  return <main id="main-content"><header className="explorer-hero"><div className="shell"><SectionLabel>Opportunity intelligence</SectionLabel><div><h1>Opportunity Explorer</h1><p>Compare fields by the legal condition that creates demand, who pays, who may enter, how income recurs and where professional risk sits.</p></div><dl><div><dt>Fields mapped</dt><dd>{opportunities.length}</dd></div><div><dt>Jurisdictional centre</dt><dd>Nigeria</dd></div><div><dt>Method</dt><dd>14-part analysis</dd></div></dl></div></header><div className="shell"><Suspense fallback={<div className="explorer-loading">Preparing the opportunity index…</div>}><OpportunityExplorer records={opportunities} /></Suspense></div><JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Money in the Law Opportunity Explorer", url: `${siteConfig.url}/opportunity-explorer`, description: "A filterable index of legal-economy opportunities." }} /></main>;
}
