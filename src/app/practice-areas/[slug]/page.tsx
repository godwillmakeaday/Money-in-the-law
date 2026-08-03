import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaxonomyPage } from "@/components/taxonomy-page";
import { getAllContent } from "@/lib/content/repository";
import { taxonomySlug, taxonomyValues, valueFromSlug } from "@/lib/taxonomy";

export function generateStaticParams() { return taxonomyValues("practiceAreas").map((value) => ({ slug: taxonomySlug(value) })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const value = valueFromSlug("practiceAreas", slug); return value ? { title: value, description: `Articles and opportunity profiles in ${value}.`, alternates: { canonical: `/practice-areas/${slug}` } } : {}; }
export default async function PracticeAreaPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const value = valueFromSlug("practiceAreas", slug); if (!value) notFound(); return <TaxonomyPage label={value} type="Practice area" records={getAllContent().filter((record) => record.practiceAreas.includes(value))} />; }
