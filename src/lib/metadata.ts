import type { Metadata } from "next";
import type { ContentRecord } from "@/lib/content/schema";
import { hrefFor } from "@/lib/content/repository";

export function metadataFor(record: ContentRecord): Metadata {
  const path = hrefFor(record);
  const og = `/og?title=${encodeURIComponent(record.title)}&label=${encodeURIComponent(record.contentType === "opportunity" ? "Legal Opportunity Analysis" : record.desk.replaceAll("-", " "))}`;
  return {
    title: record.title,
    description: record.summary,
    alternates: { canonical: path },
    openGraph: { type: "article", title: record.title, description: record.summary, url: path, images: [{ url: og, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: record.title, description: record.summary, images: [og] },
  };
}
