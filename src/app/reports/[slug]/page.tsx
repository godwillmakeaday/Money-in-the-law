import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/detail-page";
import { getByType, getContent } from "@/lib/content/repository";
import { metadataFor } from "@/lib/metadata";

export function generateStaticParams() { return getByType("report").map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const record = getContent("report", slug); return record ? metadataFor(record) : {}; }
export default async function ReportPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const record = getContent("report", slug); if (!record) notFound(); return <DetailPage record={record} />; }
