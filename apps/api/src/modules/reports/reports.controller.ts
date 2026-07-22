import { Body, Controller, Get, Param, Post, Query, UseGuards } from "@nestjs/common";
import { createReportSchema, CreateReportInput, verifyReportSchema, VerifyReportInput } from "@smart-traffic/shared";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { AuthenticatedUser } from "../auth/strategies/jwt.strategy";
import { ReportsService } from "./reports.service";

@Controller("reports")
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Post()
  async create(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(createReportSchema)) input: CreateReportInput,
  ) {
    return this.reportsService.createReport(user.id, input);
  }

  @Get("nearby")
  async nearby(@Query("lat") lat: string, @Query("lng") lng: string) {
    return this.reportsService.findNearby(Number.parseFloat(lat), Number.parseFloat(lng));
  }

  @Post(":id/verify")
  async verify(
    @CurrentUser() user: AuthenticatedUser,
    @Param("id") id: string,
    @Body(new ZodValidationPipe(verifyReportSchema)) body: VerifyReportInput,
  ) {
    await this.reportsService.verifyReport(user.id, id, body.isUpvote);
  }
}
