import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TaxonomyPage } from "@/components/taxonomy-page";
import { getByZone } from "@/lib/content/repository";
import { zoneInfo } from "@/lib/site";
import type { Zone } from "@/lib/content/schema";

const zones = Object.keys(zoneInfo) as Zone[];
export function generateStaticParams() { return zones.map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const info = zoneInfo[slug as Zone]; return info ? { title: info.label, description: info.description, alternates: { canonical: `/zones/${slug}` } } : {}; }
export default async function ZonePage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; if (!zones.includes(slug as Zone)) notFound(); const info = zoneInfo[slug as Zone]; return <TaxonomyPage label={info.label} type="Opportunity zone" records={getByZone(slug as Zone)} />; }
