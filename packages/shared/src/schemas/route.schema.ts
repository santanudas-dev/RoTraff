import { z } from "zod";

export const geoPointSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const addressSuggestionSchema = z.object({
  formattedText: z.string(),
  landmark: z.string().nullable(),
  pinCode: z.string().nullable(),
  city: z.string(),
  state: z.string(),
  location: geoPointSchema,
});

export const routePlanRequestSchema = z.object({
  origin: geoPointSchema,
  destination: geoPointSchema,
  preferences: z
    .object({
      avoidTolls: z.boolean().optional(),
      avoidWaterlogging: z.boolean().optional(),
    })
    .optional(),
});

export const routeTypeSchema = z.enum(["FASTEST", "ECO", "ALTERNATIVE"]);

export const routeOptionSchema = z.object({
  type: routeTypeSchema,
  distanceMeters: z.number(),
  durationSeconds: z.number(),
  etaAt: z.string(),
  ecoScore: z.number().min(0).max(100).optional(),
  geometry: z.object({
    type: z.literal("LineString"),
    coordinates: z.array(z.tuple([z.number(), z.number()])),
  }),
});

export const routePlanResponseSchema = z.object({
  routes: z.array(routeOptionSchema),
  recommendedRouteIndex: z.number().int().min(0),
});

export type GeoPointInput = z.infer<typeof geoPointSchema>;
export type AddressSuggestion = z.infer<typeof addressSuggestionSchema>;
export type RoutePlanRequest = z.infer<typeof routePlanRequestSchema>;
export type RouteType = z.infer<typeof routeTypeSchema>;
export type RouteOption = z.infer<typeof routeOptionSchema>;
export type RoutePlanResponse = z.infer<typeof routePlanResponseSchema>;
