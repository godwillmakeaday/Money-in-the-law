import type { MetadataRoute } from "next";
import { getAllContent, hrefFor } from "@/lib/content/repository";
import { siteConfig } from "@/lib/site";
import { taxonomySlug, taxonomyValues } from "@/lib/taxonomy";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = ["", "/practice", "/emerging-fields", "/legal-businesses", "/careers-beyond-practice", "/law-firm-economics", "/law-created-markets", "/reports", "/opportunity-explorer", "/search", "/about", "/editorial-standards", "/ethics", "/privacy", "/terms", "/contact"];
  const content = getAllContent().map((record) => ({ url: `${siteConfig.url}${hrefFor(record)}`, lastModified: new Date(`${record.updatedAt}T00:00:00Z`), changeFrequency: "monthly" as const, priority: record.featured ? 0.8 : 0.7 }));
  const zones = ["practising-law", "around-law", "because-law-exists"].map((zone) => ({ url: `${siteConfig.url}/zones/${zone}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 }));
  const jurisdictions = taxonomyValues("jurisdictions").map((value) => ({ url: `${siteConfig.url}/jurisdictions/${taxonomySlug(value)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 }));
  const practices = taxonomyValues("practiceAreas").map((value) => ({ url: `${siteConfig.url}/practice-areas/${taxonomySlug(value)}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 }));
  return [...staticPaths.map((path) => ({ url: `${siteConfig.url}${path}`, lastModified: now, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 })), ...content, ...zones, ...jurisdictions, ...practices];
}
