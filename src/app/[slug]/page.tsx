import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeskPage } from "@/components/desk-page";
import { InstitutionPage, type InstitutionSlug } from "@/components/institution-page";
import { deskInfo } from "@/lib/site";
import type { Desk } from "@/lib/content/schema";

const desks = Object.keys(deskInfo).filter((key) => key !== "reports") as Desk[];
const institutions: InstitutionSlug[] = ["about", "editorial-standards", "ethics", "privacy", "terms", "contact"];
const slugs = [...desks, ...institutions];

export function generateStaticParams() { return slugs.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (desks.includes(slug as Desk)) {
    const info = deskInfo[slug as Desk];
    return { title: info.label, description: info.description, alternates: { canonical: `/${slug}` } };
  }
  const title = slug === "about" ? "About" : slug.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
  return { title, alternates: { canonical: `/${slug}` } };
}

export default async function RootSectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (desks.includes(slug as Desk)) return <DeskPage desk={slug as Desk} />;
  if (institutions.includes(slug as InstitutionSlug)) return <InstitutionPage slug={slug as InstitutionSlug} />;
  notFound();
}
