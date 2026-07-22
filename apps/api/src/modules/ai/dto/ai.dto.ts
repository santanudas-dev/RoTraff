import { z } from "zod";
import { routeOptionSchema } from "@smart-traffic/shared";

export const recommendRouteRequestSchema = z.object({
  routeOptions: z.array(routeOptionSchema).min(1),
});

export const ecoScoreRequestSchema = z.object({
  distanceMeters: z.number().positive(),
  durationSeconds: z.number().positive(),
  trafficSeverity: z.enum(["LOW", "MODERATE", "HEAVY", "SEVERE"]),
});

export type RecommendRouteRequest = z.infer<typeof recommendRouteRequestSchema>;
export type EcoScoreRequest = z.infer<typeof ecoScoreRequestSchema>;
