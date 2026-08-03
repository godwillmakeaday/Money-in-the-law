import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const index = JSON.parse(await readFile(new URL("../src/generated/content-index.json", import.meta.url), "utf8"));
const requiredTitles = [
  "The Legal Profession Is Not the Whole Legal Economy", "Litigation as an Economic Model",
  "Building a Retainer-Based Legal Practice", "The Economics of Property Verification",
  "Legal Publishing as a Business", "Careers in Compliance for Legally Trained Professionals",
  "Artificial Intelligence Governance as an Emerging Practice Field", "Court Transcription and the Litigation-Support Economy",
  "Intellectual Property Valuation", "The Business of Arbitration Centres", "Why Some Busy Law Firms Remain Unprofitable",
  "Pricing Legal Judgment, Not Merely Legal Time", "What New Regulations Create New Businesses?",
  "The Lawyer as Institution Builder", "From Legal Knowledge to Legal Products",
  "Opportunities Created by Data-Protection Obligations", "Legal Research as a Professional Service",
  "The Economics of Law-Firm Specialisation",
];

test("content index contains the required launch system", () => {
  assert.equal(index.length, 19);
  assert.ok(index.filter((record) => record.contentType === "opportunity").length >= 10);
  assert.ok(index.filter((record) => record.contentType !== "opportunity" && record.body.length > 500).length >= 8);
  for (const title of requiredTitles) assert.ok(index.some((record) => record.title === title), `missing: ${title}`);
});

test("all three opportunity zones remain represented", () => {
  assert.deepEqual(new Set(index.map((record) => record.primaryZone)), new Set(["practising-law", "around-law", "because-law-exists"]));
});

test("opportunity profiles contain complete analysis and scorecards", () => {
  const fields = ["legalTrigger", "problemCreated", "affectedParties", "serviceOpportunity", "qualificationNote", "entryRequirements", "ethicalBoundaries", "technologyScale", "risks", "futureOutlook", "firstEntryRoute", "demandScore", "accessibilityScore", "recurringScore", "regulatoryComplexityScore", "competitionScore", "scalabilityScore", "professionalRiskScore", "futureGrowthScore"];
  for (const record of index.filter((item) => item.contentType === "opportunity")) {
    for (const field of fields) assert.ok(record[field], `${record.slug} is missing ${field}`);
  }
});

test("related content references resolve", () => {
  const slugs = new Set(index.map((record) => record.slug));
  for (const record of index) for (const related of record.relatedSlugs) assert.ok(slugs.has(related), `${record.slug} links to missing ${related}`);
});

test("launch copy contains no placeholder language", () => {
  const text = JSON.stringify(index).toLowerCase();
  assert.equal(text.includes("lorem ipsum"), false);
  assert.equal(text.includes("coming soon"), false);
});
