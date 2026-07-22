import { z } from "zod";

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(80).optional(),
  avatarUrl: z.string().url().optional(),
  preferredLanguage: z.enum(["en", "hi", "bn"]).optional(),
});

export const userProfileSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string(),
  email: z.string().email().nullable(),
  phoneNumber: z.string().nullable(),
  avatarUrl: z.string().url().nullable(),
  preferredLanguage: z.string(),
  trustScore: z.number().int(),
  role: z.string(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type UserProfile = z.infer<typeof userProfileSchema>;
