import { z } from "zod";
import { geoPointSchema } from "./route.schema";

export const reportCategorySchema = z.enum([
  "POTHOLE",
  "WATERLOGGING",
  "ACCIDENT",
  "CONSTRUCTION",
  "ILLEGAL_PARKING",
  "SIGNAL_FAILURE",
  "UNSAFE_ROAD",
  "FLOOD",
]);

export const reportStatusSchema = z.enum([
  "PENDING",
  "VERIFIED",
  "DISPUTED",
  "EXPIRED",
  "REMOVED_SPAM",
]);

export const createReportSchema = z.object({
  category: reportCategorySchema,
  description: z.string().max(500).optional(),
  location: geoPointSchema,
});

export const verifyReportSchema = z.object({
  isUpvote: z.boolean(),
});

export const reportSchema = z.object({
  id: z.string().uuid(),
  authorId: z.string().uuid(),
  category: reportCategorySchema,
  description: z.string().nullable(),
  status: reportStatusSchema,
  location: geoPointSchema,
  photoUrls: z.array(z.string().url()),
  verifiedCount: z.number().int(),
  disputedCount: z.number().int(),
  expiresAt: z.string(),
  createdAt: z.string(),
});

export type ReportCategory = z.infer<typeof reportCategorySchema>;
export type ReportStatus = z.infer<typeof reportStatusSchema>;
export type CreateReportInput = z.infer<typeof createReportSchema>;
export type VerifyReportInput = z.infer<typeof verifyReportSchema>;
export type Report = z.infer<typeof reportSchema>;
