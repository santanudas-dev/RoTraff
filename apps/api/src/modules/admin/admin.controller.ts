import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import {
  banUserSchema,
  BanUserInput,
  updateReportStatusSchema,
  UpdateReportStatusInput,
  updateUserRoleSchema,
  UpdateUserRoleInput,
} from "@smart-traffic/shared";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator";
import { AdminService } from "./admin.service";
import { paginationQuerySchema, PaginationQuery } from "./dto/pagination.dto";

@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("dashboard/stats")
  @Roles("ADMIN")
  async dashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get("reports")
  @Roles("MODERATOR", "ADMIN")
  async reports(@Query(new ZodValidationPipe(paginationQuerySchema)) query: PaginationQuery) {
    return this.adminService.listPendingReports(query.page, query.limit);
  }

  @Patch("reports/:id/status")
  @Roles("MODERATOR", "ADMIN")
  async updateReportStatus(
    @Param("id") id: string,
    @Body(new ZodValidationPipe(updateReportStatusSchema)) body: UpdateReportStatusInput,
  ) {
    return this.adminService.updateReportStatus(id, body.status);
  }

  @Get("users")
  @Roles("ADMIN")
  async users(
    @Query(new ZodValidationPipe(paginationQuerySchema)) query: PaginationQuery,
    @Query("search") search?: string,
  ) {
    return this.adminService.listUsers(query.page, query.limit, search);
  }

  @Patch("users/:id/role")
  @Roles("ADMIN")
  async updateUserRole(
    @Param("id") id: string,
    @Body(new ZodValidationPipe(updateUserRoleSchema)) body: UpdateUserRoleInput,
  ) {
    return this.adminService.updateUserRole(id, body);
  }

  @Post("users/:id/ban")
  @Roles("ADMIN")
  async banUser(
    @Param("id") id: string,
    @Body(new ZodValidationPipe(banUserSchema)) body: BanUserInput,
  ) {
    await this.adminService.banUser(id, body);
  }
}
