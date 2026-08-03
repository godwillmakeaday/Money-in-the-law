import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SectionLabel } from "@/components/content-ui";

export type InstitutionSlug = "about" | "editorial-standards" | "ethics" | "privacy" | "terms" | "contact";

const pages: Record<Exclude<InstitutionSlug, "contact">, { eyebrow: string; title: string; standfirst: string; sections: { title: string; body: string }[] }> = {
  about: {
    eyebrow: "The institution",
    title: "Mapping an economy hidden inside the legal system.",
    standfirst: "Money in the Law is a lawyers-first publication and opportunity-intelligence platform studying how law creates work, services, businesses, technology, institutions and markets.",
    sections: [
      { title: "The proposition", body: "The legal profession is only one part of the legal economy. Direct practice matters, but so do the businesses around practice and the markets created by rights, obligations, regulation, disputes and institutional uncertainty." },
      { title: "Nigeria-centred, not Nigeria-confined", body: "The publication begins from Nigerian professional and institutional realities. It identifies jurisdiction whenever law matters and uses comparative material as comparison—not as authority automatically applicable in Nigeria." },
      { title: "The long institution", body: "The future Legal Economy Institute will develop methods, reports, indexes, training and professional intelligence. Authority must precede monetisation, and research claims must remain proportionate to evidence." },
    ],
  },
  "editorial-standards": {
    eyebrow: "How we work",
    title: "Facts, interpretation, hypothesis and recommendation are not the same thing.",
    standfirst: "Our editorial system is designed to make commercial opportunity legible without manufacturing certainty or flattening jurisdictional difference.",
    sections: [
      { title: "Source discipline", body: "Specific claims about statutes, cases, regulators, market size or income require an inspectable source and appropriate jurisdiction. When source verification is incomplete, we omit the claim or mark it for editorial verification." },
      { title: "Classification discipline", body: "Every opportunity has a primary zone and a provider classification. We state whether an activity is lawyer-only, lawyer-led, lawyer-preferred or open to qualified non-lawyers." },
      { title: "Corrections and updates", body: "Substantive corrections should be visible. Dates distinguish first publication from later review, and changing law should trigger a new authority check rather than silent confidence." },
      { title: "Commercial independence", body: "Sponsorship, membership or directory revenue must not determine editorial scores, coverage or conclusions. Paid placement should never masquerade as research." },
    ],
  },
  ethics: {
    eyebrow: "Ethics and opportunity",
    title: "Commercial possibility never overrides professional duty.",
    standfirst: "Law creates economic opportunity partly because people face vulnerability, uncertainty and unequal power. That makes ethical restraint central to the platform—not an appendix.",
    sections: [
      { title: "Professional boundaries", body: "Some services are restricted to qualified practitioners. Classification is informational and not a substitute for checking current professional and sector rules in the relevant jurisdiction." },
      { title: "No exploitation of urgency", body: "The existence of fear, dispute, regulatory exposure or information asymmetry does not justify predatory pricing, false certainty, unethical solicitation or needless procedural complexity." },
      { title: "Institutional improvement", body: "We favour opportunities that help people comply, verify, understand and resolve problems more reliably. We are cautious about businesses whose advantage depends on preserving opacity or informal access." },
      { title: "Scores are judgments", body: "Opportunity scores organise inquiry. They are not earnings estimates, investment advice, a forecast of success or permission to perform regulated work." },
    ],
  },
  privacy: {
    eyebrow: "Legal notice",
    title: "Privacy",
    standfirst: "This prototype is designed to collect no personal information unless a configured provider successfully receives a form submission.",
    sections: [
      { title: "Forms", body: "Newsletter and contact forms validate information on the server. If no provider is configured, the site tells the user that nothing was stored or sent. A production operator should update this notice to identify every provider, purpose, retention period and right." },
      { title: "Analytics", body: "The included analytics boundary defaults to no invasive tracking. A production deployment should disclose any analytics provider and avoid collecting information that is unnecessary for editorial improvement." },
      { title: "Security and retention", body: "Production credentials belong in server-side environment variables. Retention should be limited to the purpose stated, with access controlled and deletion processes documented." },
    ],
  },
  terms: {
    eyebrow: "Legal notice",
    title: "Terms of use",
    standfirst: "Money in the Law provides education and professional intelligence. It does not provide personalised legal, financial or investment advice and does not guarantee income.",
    sections: [
      { title: "Editorial information", body: "Content is general and jurisdiction-conscious. Readers should obtain current professional advice before acting on a legal matter, regulated activity, career decision or investment." },
      { title: "Opportunity profiles", body: "Classifications and scores are editorial assessments. They do not certify competence, promise market demand, authorise restricted work or replace licensing and ethical checks." },
      { title: "Intellectual property", body: "Original site text, design and taxonomy are protected subject to applicable law. Short quotation with attribution may be permitted; systematic republication or database extraction requires written permission." },
      { title: "Prototype status", body: "This build includes honest configuration states for services that require an external provider. The operator must complete legal review and provider details before public launch." },
    ],
  },
};

export function InstitutionPage({ slug }: { slug: InstitutionSlug }) {
  if (slug === "contact") return <ContactPage />;
  const page = pages[slug];
  return <main id="main-content"><header className="institution-hero"><div className="shell"><p className="eyebrow">{page.eyebrow}</p><h1>{page.title}</h1><p>{page.standfirst}</p></div></header><div className="shell institution-layout"><aside><SectionLabel>Money in the Law</SectionLabel><nav><Link href="/about">About</Link><Link href="/editorial-standards">Editorial standards</Link><Link href="/ethics">Ethics</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/contact">Contact</Link></nav></aside><div className="institution-sections">{page.sections.map((section, index) => <section key={section.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></section>)}</div></div></main>;
}

function ContactPage() {
  return <main id="main-content"><header className="institution-hero"><div className="shell"><p className="eyebrow">Contact the editorial institution</p><h1>Bring us a field worth mapping.</h1><p>Editorial corrections, research collaborations, institutional enquiries and well-defined opportunity leads are welcome.</p></div></header><div className="shell contact-layout"><div><SectionLabel>Before you write</SectionLabel><h2>What makes a useful enquiry?</h2><p>State the jurisdiction, the legal or institutional condition involved, who experiences the problem and what evidence is available. Do not send confidential client material through this public form.</p><div className="contact-note"><strong>Not for legal instructions</strong><p>This publication does not accept legal representation through the contact form.</p></div></div><ContactForm /></div></main>;
}
