import type { Desk, Zone } from "@/lib/content/schema";

export const siteConfig = {
  name: "Money in the Law",
  descriptor: "Careers, businesses and opportunities in the legal economy.",
  proposition: "The legal profession is only one part of the legal economy.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://moneyinthelaw.com",
};

export const zoneInfo: Record<Zone, { label: string; short: string; description: string }> = {
  "practising-law": {
    label: "Money From Practising Law",
    short: "Practising Law",
    description: "Advocacy, advice, transactions and specialist services performed by lawyers.",
  },
  "around-law": {
    label: "Money Around the Practice of Law",
    short: "Around the Law",
    description: "Businesses and careers serving lawyers, courts, regulators and legal institutions.",
  },
  "because-law-exists": {
    label: "Money Created Because Law Exists",
    short: "Because Law Exists",
    description: "Markets created by regulation, rights, obligations, disputes and uncertainty.",
  },
};

export const deskInfo: Record<Desk, { label: string; description: string }> = {
  practice: {
    label: "Legal Practice",
    description: "How legal judgment becomes professional work: advocacy, advisory services, transactions, retainers and specialisation.",
  },
  "emerging-fields": {
    label: "Emerging Fields",
    description: "New legal demand forming where technology, regulation and social change move faster than settled professional categories.",
  },
  "legal-businesses": {
    label: "Legal Businesses",
    description: "Enterprises built around courts, firms, regulators, legal information and the infrastructure of justice.",
  },
  "careers-beyond-practice": {
    label: "Careers Beyond Practice",
    description: "Professional pathways that use legal formation beyond conventional client representation.",
  },
  "law-firm-economics": {
    label: "Law-Firm Economics",
    description: "The pricing, operations, knowledge, client structure and ethical disciplines that make a law firm economically durable.",
  },
  "law-created-markets": {
    label: "Law-Created Markets",
    description: "Commercial demand that exists because a rule creates duties, risk, permissions, rights or institutional uncertainty.",
  },
  reports: {
    label: "Reports and Research",
    description: "Evidence-led inquiry into the size, structure, access gaps and future direction of the legal economy.",
  },
};

export const navItems = [
  ["Practice", "/practice"],
  ["Emerging Fields", "/emerging-fields"],
  ["Legal Businesses", "/legal-businesses"],
  ["Careers Beyond Practice", "/careers-beyond-practice"],
  ["Law-Firm Economics", "/law-firm-economics"],
  ["Law-Created Markets", "/law-created-markets"],
  ["Reports", "/reports"],
  ["About", "/about"],
] as const;
