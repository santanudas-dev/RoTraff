import { z } from "zod";
import { addressSuggestionSchema } from "./route.schema";

export const placeLabelSchema = z.enum(["HOME", "OFFICE", "COLLEGE", "OTHER"]);

export const createFavoritePlaceSchema = z.object({
  address: addressSuggestionSchema,
  label: placeLabelSchema,
  customName: z.string().max(60).optional(),
});

export const updateFavoritePlaceSchema = z.object({
  label: placeLabelSchema.optional(),
  customName: z.string().max(60).optional(),
});

export const favoritePlaceSchema = z.object({
  id: z.string().uuid(),
  label: placeLabelSchema,
  customName: z.string().nullable(),
  address: addressSuggestionSchema,
  createdAt: z.string(),
});

export type PlaceLabel = z.infer<typeof placeLabelSchema>;
export type CreateFavoritePlaceInput = z.infer<typeof createFavoritePlaceSchema>;
export type UpdateFavoritePlaceInput = z.infer<typeof updateFavoritePlaceSchema>;
export type FavoritePlace = z.infer<typeof favoritePlaceSchema>;
