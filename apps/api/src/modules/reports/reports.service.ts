import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateReportInput, Report } from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";
import { AddressesRepository } from "../addresses/addresses.repository";
import { GeocodingService } from "../geocoding/geocoding.service";
import { ReportsGateway } from "./reports.gateway";
import { ReportsRepository, NearbyReportRow } from "./reports.repository";
import {
  REPORT_AUTO_VERIFY_UPVOTE_THRESHOLD,
  REPORT_EXPIRY_HOURS,
  TRUST_SCORE_PER_UPVOTE_GIVEN,
  TRUST_SCORE_PER_VERIFIED_REPORT,
  TRUSTED_REPORTER_THRESHOLD,
} from "./reports.constants";

@Injectable()
export class ReportsService {
  constructor(
    private readonly reportsRepository: ReportsRepository,
    private readonly prisma: PrismaService,
    private readonly addressesRepository: AddressesRepository,
    private readonly geocodingService: GeocodingService,
    private readonly reportsGateway: ReportsGateway,
  ) {}

  async createReport(authorId: string, input: CreateReportInput): Promise<{ id: string }> {
    const resolvedAddress = await this.geocodingService.reverseGeocode(
      input.location.lat,
      input.location.lng,
    );

    const address = await this.addressesRepository.create({
      formattedText: resolvedAddress.formattedText,
      landmark: resolvedAddress.landmark,
      pinCode: resolvedAddress.pinCode,
      city: resolvedAddress.city,
      state: resolvedAddress.state,
      lat: input.location.lat,
      lng: input.location.lng,
    });

    const expiresAt = new Date(
      Date.now() + REPORT_EXPIRY_HOURS[input.category] * 60 * 60 * 1000,
    );

    const created = await this.reportsRepository.createReport({
      authorId,
      category: input.category,
      description: input.description ?? null,
      lat: input.location.lat,
      lng: input.location.lng,
      addressId: address.id,
      photoUrls: [],
      expiresAt,
    });

    if (!created) {
      throw new NotFoundException("Report could not be created");
    }

    this.reportsGateway.broadcastNewReport({
      id: created.id,
      category: input.category,
      location: input.location,
    });

    return { id: created.id };
  }

  async verifyReport(userId: string, reportId: string, isUpvote: boolean): Promise<void> {
    const existingVerification = await this.reportsRepository.findExistingVerification(
      reportId,
      userId,
    );

    if (existingVerification) {
      throw new ConflictException("You have already verified this report");
    }

    const authorId = await this.reportsRepository.getReportAuthorId(reportId);

    if (!authorId) {
      throw new NotFoundException("Report not found");
    }

    await this.reportsRepository.recordVerification(reportId, userId, isUpvote);
    const updatedReport = await this.reportsRepository.incrementVerificationCount(
      reportId,
      isUpvote,
    );

    await this.prisma.user.update({
      where: { id: userId },
      data: { trustScore: { increment: TRUST_SCORE_PER_UPVOTE_GIVEN } },
    });

    if (isUpvote && updatedReport.verifiedCount >= REPORT_AUTO_VERIFY_UPVOTE_THRESHOLD) {
      await this.prisma.report.update({ where: { id: reportId }, data: { status: "VERIFIED" } });
      await this.promoteAuthorIfEligible(authorId);
    }
  }

  private async promoteAuthorIfEligible(authorId: string): Promise<void> {
    const author = await this.prisma.user.update({
      where: { id: authorId },
      data: { trustScore: { increment: TRUST_SCORE_PER_VERIFIED_REPORT } },
    });

    if (author.trustScore >= TRUSTED_REPORTER_THRESHOLD && author.role === "COMMUTER") {
      await this.prisma.user.update({
        where: { id: authorId },
        data: { role: "TRUSTED_REPORTER" },
      });
    }
  }

  async findNearby(lat: number, lng: number): Promise<Report[]> {
    const rows = await this.reportsRepository.findNearby(lat, lng);

    return rows.map((row: NearbyReportRow) => ({
      id: row.id,
      authorId: row.author_id,
      category: row.category as Report["category"],
      description: row.description,
      status: row.status as Report["status"],
      location: { lat: row.latitude, lng: row.longitude },
      photoUrls: row.photo_urls,
      verifiedCount: row.verified_count,
      disputedCount: row.disputed_count,
      expiresAt: row.expires_at.toISOString(),
      createdAt: row.created_at.toISOString(),
    }));
  }
}
