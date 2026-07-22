import { z } from "zod";

export const routeRecommendationResponseSchema = z.object({
  recommendedIndex: z.number().int().min(0),
  reasoning: z.string().max(280),
});

export const ecoScoreResponseSchema = z.object({
  score: z.number().min(0).max(100),
  co2EstimateGrams: z.number().min(0),
});

export const departureRecommendationResponseSchema = z.object({
  recommendedDepartureTime: z.string(),
  reasoning: z.string().max(280),
});

export type RouteRecommendationResponse = z.infer<typeof routeRecommendationResponseSchema>;
export type EcoScoreResponse = z.infer<typeof ecoScoreResponseSchema>;
export type DepartureRecommendationResponse = z.infer<
  typeof departureRecommendationResponseSchema
>;
