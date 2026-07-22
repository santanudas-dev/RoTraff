import { z } from "zod";
import { reportStatusSchema } from "./report.schema";
import { userRoleSchema } from "./auth.schema";

export const dashboardStatsSchema = z.object({
  totalUsers: z.number().int(),
  totalReports: z.number().int(),
  activeIncidents: z.number().int(),
  reportsToday: z.number().int(),
});

export const updateReportStatusSchema = z.object({
  status: reportStatusSchema,
});

export const updateUserRoleSchema = z.object({
  role: userRoleSchema,
});

export const banUserSchema = z.object({
  reason: z.string().min(1).max(500),
});

export const adminUserListItemSchema = z.object({
  id: z.string().uuid(),
  fullName: z.string(),
  email: z.string().nullable(),
  phoneNumber: z.string().nullable(),
  role: userRoleSchema,
  isBanned: z.boolean(),
  createdAt: z.string(),
});

export type DashboardStats = z.infer<typeof dashboardStatsSchema>;
export type UpdateReportStatusInput = z.infer<typeof updateReportStatusSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type BanUserInput = z.infer<typeof banUserSchema>;
export type AdminUserListItem = z.infer<typeof adminUserListItemSchema>;
