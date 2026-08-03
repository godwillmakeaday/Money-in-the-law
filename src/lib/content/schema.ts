import { z } from "zod";

export const zoneSchema = z.enum([
  "practising-law",
  "around-law",
  "because-law-exists",
]);

export const deskSchema = z.enum([
  "practice",
  "emerging-fields",
  "legal-businesses",
  "careers-beyond-practice",
  "law-firm-economics",
  "law-created-markets",
  "reports",
]);

export const providerAccessSchema = z.enum([
  "lawyer-only",
  "lawyer-led",
  "lawyer-preferred",
  "open-qualified-non-lawyers",
]);

export const marketStageSchema = z.enum([
  "Established",
  "Growing",
  "Emerging",
  "Frontier",
]);

export const levelSchema = z.enum(["Low", "Moderate", "High", "Very high"]);
export const scoreSchema = z.coerce.number().int().min(1).max(5);

export const contentRecordSchema = z.object({
  title: z.string().min(8),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  standfirst: z.string().min(30),
  summary: z.string().min(30),
  contentType: z.enum(["article", "opportunity", "report"]),
  primaryZone: zoneSchema,
  relatedZones: z.array(zoneSchema).default([]),
  desk: deskSchema,
  practiceAreas: z.array(z.string()).min(1),
  industries: z.array(z.string()).min(1),
  jurisdictions: z.array(z.string()).min(1),
  clientTypes: z.array(z.string()).min(1),
  providerAccess: providerAccessSchema,
  qualificationRequirements: z.array(z.string()).min(1),
  incomeModels: z.array(
    z.enum([
      "Transactional",
      "Recurring",
      "Retainer",
      "Institutional",
      "Project-based",
      "Subscription",
      "Licensing",
      "Speculative",
    ]),
  ).min(1),
  experienceLevel: z.enum(["Entry", "Developing", "Experienced", "Specialist"]),
  marketStage: marketStageSchema,
  technologyImpact: levelSchema,
  ethicalSensitivity: levelSchema,
  recurringDemand: levelSchema,
  entryDifficulty: levelSchema,
  author: z.string().min(2),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  readingTime: z.coerce.number().int().positive(),
  featured: z.boolean(),
  sources: z.array(z.string()).default([]),
  relatedSlugs: z.array(z.string()).default([]),
  whoPays: z.string().min(2),
  demandDriver: z.string().min(2),
  litigationMode: z.enum(["Litigation", "Non-litigation", "Both"]),
  body: z.string().min(80),
  sourcePath: z.string(),
  legalTrigger: z.string().optional(),
  problemCreated: z.string().optional(),
  affectedParties: z.string().optional(),
  serviceOpportunity: z.string().optional(),
  qualificationNote: z.string().optional(),
  entryRequirements: z.array(z.string()).optional(),
  ethicalBoundaries: z.string().optional(),
  technologyScale: z.string().optional(),
  risks: z.string().optional(),
  futureOutlook: z.string().optional(),
  firstEntryRoute: z.string().optional(),
  demandScore: scoreSchema.optional(),
  accessibilityScore: scoreSchema.optional(),
  recurringScore: scoreSchema.optional(),
  regulatoryComplexityScore: scoreSchema.optional(),
  competitionScore: scoreSchema.optional(),
  scalabilityScore: scoreSchema.optional(),
  professionalRiskScore: scoreSchema.optional(),
  futureGrowthScore: scoreSchema.optional(),
});

export type Zone = z.infer<typeof zoneSchema>;
export type Desk = z.infer<typeof deskSchema>;
export type ContentRecord = z.infer<typeof contentRecordSchema>;
