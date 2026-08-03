import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaxonomyPage } from "@/components/taxonomy-page";
import { getAllContent } from "@/lib/content/repository";
import { taxonomySlug, taxonomyValues, valueFromSlug } from "@/lib/taxonomy";

export function generateStaticParams() { return taxonomyValues("jurisdictions").map((value) => ({ slug: taxonomySlug(value) })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const value = valueFromSlug("jurisdictions", slug); return value ? { title: `${value} Legal Economy`, description: `Money in the Law analysis classified for ${value}.`, alternates: { canonical: `/jurisdictions/${slug}` } } : {}; }
export default async function JurisdictionPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const value = valueFromSlug("jurisdictions", slug); if (!value) notFound(); return <TaxonomyPage label={value} type="Jurisdiction" records={getAllContent().filter((record) => record.jurisdictions.includes(value))} />; }
