import { getAllContent } from "@/lib/content/repository";

export function taxonomySlug(value: string) { return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export function taxonomyValues(field: "jurisdictions" | "practiceAreas") {
  return Array.from(new Set(getAllContent().flatMap((record) => record[field]))).sort();
}

export function valueFromSlug(field: "jurisdictions" | "practiceAreas", slug: string) {
  return taxonomyValues(field).find((value) => taxonomySlug(value) === slug);
}
