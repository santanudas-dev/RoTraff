import { AdminUserListItem, DashboardStats, ReportStatus } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

interface Paginated<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

interface AdminReportItem {
  id: string;
  category: string;
  status: string;
  createdAt: string;
  author: { fullName: string };
}

export const adminApi = {
  async getDashboardStats(): Promise<DashboardStats> {
    const response = await httpClient.get<DashboardStats>("/admin/dashboard/stats");
    return response.data;
  },

  async getPendingReports(page = 1, limit = 20): Promise<Paginated<AdminReportItem>> {
    const response = await httpClient.get<Paginated<AdminReportItem>>("/admin/reports", {
      params: { page, limit },
    });
    return response.data;
  },

  async updateReportStatus(id: string, status: ReportStatus): Promise<void> {
    await httpClient.patch(`/admin/reports/${id}/status`, { status });
  },

  async getUsers(page = 1, limit = 20, search?: string): Promise<Paginated<AdminUserListItem>> {
    const response = await httpClient.get<Paginated<AdminUserListItem>>("/admin/users", {
      params: { page, limit, search },
    });
    return response.data;
  },

  async banUser(id: string, reason: string): Promise<void> {
    await httpClient.post(`/admin/users/${id}/ban`, { reason });
  },
};
