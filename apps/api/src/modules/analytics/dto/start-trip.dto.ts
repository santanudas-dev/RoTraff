import { z } from "zod";
import { geoPointSchema, routeTypeSchema } from "@smart-traffic/shared";

export const startTripSchema = z.object({
  origin: geoPointSchema,
  destination: geoPointSchema,
  routeType: routeTypeSchema,
  distanceMeters: z.number().positive(),
  durationSeconds: z.number().positive(),
  baselineDistanceMeters: z.number().positive(),
  baselineDurationSeconds: z.number().positive(),
});

export type StartTripInput = z.infer<typeof startTripSchema>;
