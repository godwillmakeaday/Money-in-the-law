import type { ContentRecord } from "@/lib/content/schema";

export function OpportunityAnalysis({ record }: { record: ContentRecord }) {
  const sections = [
    ["01", "The Legal Trigger", record.legalTrigger],
    ["02", "The Problem Created", record.problemCreated],
    ["03", "The People or Institutions Affected", record.affectedParties],
    ["04", "The Paying Client", record.whoPays],
    ["05", "The Service or Product Opportunity", record.serviceOpportunity],
    ["06", "Whether Legal Qualification Is Required", record.qualificationNote],
    ["07", "Entry Requirements", record.entryRequirements?.join(" · ")],
    ["08", "Income Model", record.incomeModels.join(", ")],
    ["09", "Market Maturity", `${record.marketStage}. Entry difficulty: ${record.entryDifficulty}.`],
    ["10", "Ethical and Regulatory Boundaries", record.ethicalBoundaries],
    ["11", "Technology and Scale", record.technologyScale],
    ["12", "Risks", record.risks],
    ["13", "Future Outlook", record.futureOutlook],
    ["14", "First Practical Entry Route", record.firstEntryRoute],
  ];
  return (
    <section className="analysis-sections" aria-labelledby="analysis-heading">
      <div className="analysis-intro"><p className="eyebrow">Fourteen-part framework</p><h2 id="analysis-heading">Legal Opportunity Analysis</h2><p>From legal trigger to practical entry—without treating commercial possibility as guaranteed income.</p></div>
      <div>{sections.map(([number, title, text]) => <article key={number} id={`analysis-${number}`}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
    </section>
  );
}
