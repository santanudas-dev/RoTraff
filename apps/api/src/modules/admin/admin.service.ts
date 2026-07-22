import { Injectable } from "@nestjs/common";
import { Prisma, User } from "@prisma/client";
import {
  AdminUserListItem,
  BanUserInput,
  DashboardStats,
  ReportStatus,
  UpdateUserRoleInput,
} from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getDashboardStats(): Promise<DashboardStats> {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [totalUsers, totalReports, activeIncidents, reportsToday] = await Promise.all([
      this.prisma.user.count({ where: { deletedAt: null } }),
      this.prisma.report.count(),
      this.prisma.report.count({
        where: { status: { in: ["PENDING", "VERIFIED"] }, expiresAt: { gt: new Date() } },
      }),
      this.prisma.report.count({ where: { createdAt: { gte: startOfToday } } }),
    ]);

    return { totalUsers, totalReports, activeIncidents, reportsToday };
  }

  async listPendingReports(page: number, limit: number) {
    const [reports, total] = await Promise.all([
      this.prisma.report.findMany({
        where: { status: "PENDING" },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: { author: { select: { fullName: true } } },
      }),
      this.prisma.report.count({ where: { status: "PENDING" } }),
    ]);

    return {
      data: reports,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async updateReportStatus(reportId: string, status: ReportStatus) {
    return this.prisma.report.update({ where: { id: reportId }, data: { status } });
  }

  async listUsers(page: number, limit: number, search?: string): Promise<{
    data: AdminUserListItem[];
    meta: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const whereClause: Prisma.UserWhereInput = {
      deletedAt: null,
      ...(search
        ? {
            OR: [
              { fullName: { contains: search, mode: "insensitive" as const } },
              { email: { contains: search, mode: "insensitive" as const } },
            ],
          }
        : {}),
    };

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: whereClause,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      this.prisma.user.count({ where: whereClause }),
    ]);

    return {
      data: users.map((user: User) => ({
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        isBanned: user.isBanned,
        createdAt: user.createdAt.toISOString(),
      })),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async updateUserRole(userId: string, input: UpdateUserRoleInput) {
    return this.prisma.user.update({ where: { id: userId }, data: { role: input.role } });
  }

  async banUser(userId: string, input: BanUserInput): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { isBanned: true, bannedReason: input.reason },
    });
  }
}
