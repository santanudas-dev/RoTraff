import { z } from "zod";
import { routeTypeSchema } from "./route.schema";

export const tripSchema = z.object({
  id: z.string().uuid(),
  routeType: routeTypeSchema,
  distanceMeters: z.number().int(),
  durationSeconds: z.number().int(),
  fuelSavedMl: z.number().int().nullable(),
  co2SavedGrams: z.number().int().nullable(),
  startedAt: z.string(),
  completedAt: z.string().nullable(),
});

export const analyticsSummarySchema = z.object({
  totalTrips: z.number().int(),
  totalFuelSavedMl: z.number().int(),
  totalCo2SavedGrams: z.number().int(),
  totalTimeSavedSeconds: z.number().int(),
});

export type Trip = z.infer<typeof tripSchema>;
export type AnalyticsSummary = z.infer<typeof analyticsSummarySchema>;
