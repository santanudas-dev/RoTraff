import { z } from "zod";

const indianPhoneNumberPattern = /^[6-9]\d{9}$/;

export const emailRegistrationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
  fullName: z.string().min(2).max(80),
});

export const emailLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const phoneOtpRequestSchema = z.object({
  phoneNumber: z.string().regex(indianPhoneNumberPattern, {
    message: "Enter a valid 10-digit Indian mobile number",
  }),
});

export const phoneOtpVerifySchema = phoneOtpRequestSchema.extend({
  otp: z.string().length(6),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});

export const authTokensSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
});

export const userRoleSchema = z.enum([
  "COMMUTER",
  "TRUSTED_REPORTER",
  "MODERATOR",
  "ADMIN",
]);

export const authProviderTypeSchema = z.enum(["EMAIL", "GOOGLE", "PHONE"]);

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email().nullable(),
  phoneNumber: z.string().nullable(),
  fullName: z.string(),
  avatarUrl: z.string().url().nullable(),
  role: userRoleSchema,
  authProvider: authProviderTypeSchema,
  isPhoneVerified: z.boolean(),
  isEmailVerified: z.boolean(),
  preferredLanguage: z.string(),
  createdAt: z.string(),
});

export const authResponseSchema = z.object({
  user: userSchema,
  accessToken: z.string(),
  refreshToken: z.string(),
});

export type EmailRegistrationInput = z.infer<typeof emailRegistrationSchema>;
export type EmailLoginInput = z.infer<typeof emailLoginSchema>;
export type PhoneOtpRequestInput = z.infer<typeof phoneOtpRequestSchema>;
export type PhoneOtpVerifyInput = z.infer<typeof phoneOtpVerifySchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
export type AuthTokens = z.infer<typeof authTokensSchema>;
export type UserRole = z.infer<typeof userRoleSchema>;
export type AuthProviderType = z.infer<typeof authProviderTypeSchema>;
export type User = z.infer<typeof userSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
