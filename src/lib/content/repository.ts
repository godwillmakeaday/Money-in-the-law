import indexData from "@/generated/content-index.json";
import { contentRecordSchema, type ContentRecord, type Desk, type Zone } from "@/lib/content/schema";

const records = contentRecordSchema.array().parse(indexData);

export function getAllContent(): ContentRecord[] {
  return [...records];
}

export function getByType(type: ContentRecord["contentType"]): ContentRecord[] {
  return records.filter((record) => record.contentType === type);
}

export function getByDesk(desk: Desk): ContentRecord[] {
  return records.filter((record) => record.desk === desk);
}

export function getByZone(zone: Zone): ContentRecord[] {
  return records.filter(
    (record) => record.primaryZone === zone || record.relatedZones.includes(zone),
  );
}

export function getContent(type: ContentRecord["contentType"], slug: string) {
  return records.find((record) => record.contentType === type && record.slug === slug);
}

export function hrefFor(record: ContentRecord): string {
  const segment = record.contentType === "article" ? "articles" : record.contentType === "opportunity" ? "opportunities" : "reports";
  return `/${segment}/${record.slug}`;
}

export function getRelated(record: ContentRecord, limit = 3): ContentRecord[] {
  const explicit = record.relatedSlugs
    .map((slug) => records.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is ContentRecord => Boolean(candidate));
  const inferred = records
    .filter((candidate) => candidate.slug !== record.slug && !explicit.some((item) => item.slug === candidate.slug))
    .map((candidate) => ({
      candidate,
      score:
        (candidate.primaryZone === record.primaryZone ? 3 : 0) +
        (candidate.desk === record.desk ? 2 : 0) +
        candidate.practiceAreas.filter((area) => record.practiceAreas.includes(area)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ candidate }) => candidate);
  return [...explicit, ...inferred].slice(0, limit);
}

function searchable(record: ContentRecord): string {
  return [
    record.title,
    record.summary,
    record.standfirst,
    record.body,
    record.desk,
    record.primaryZone,
    ...record.practiceAreas,
    ...record.industries,
    ...record.jurisdictions,
  ].join(" ").toLowerCase();
}

export function searchContent(query: string): ContentRecord[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return records
    .map((record) => {
      const haystack = searchable(record);
      const title = record.title.toLowerCase();
      const score = terms.reduce((total, term) => total + (title.includes(term) ? 8 : 0) + (haystack.includes(term) ? 2 : 0), 0);
      return { record, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.record.publishedAt.localeCompare(a.record.publishedAt))
    .map(({ record }) => record);
}

export function uniqueValues(field: "practiceAreas" | "jurisdictions" | "incomeModels" | "clientTypes") {
  return Array.from(new Set(records.flatMap((record) => record[field]))).sort();
}
