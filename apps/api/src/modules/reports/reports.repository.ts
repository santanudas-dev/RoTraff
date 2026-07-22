import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../shared/database/prisma.service";
import { NEARBY_REPORT_RADIUS_METERS } from "./reports.constants";

export interface NearbyReportRow {
  id: string;
  author_id: string;
  category: string;
  description: string | null;
  status: string;
  photo_urls: string[];
  verified_count: number;
  disputed_count: number;
  expires_at: Date;
  created_at: Date;
  longitude: number;
  latitude: number;
}

@Injectable()
export class ReportsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findNearby(lat: number, lng: number, radiusMeters = NEARBY_REPORT_RADIUS_METERS) {
    return this.prisma.$queryRaw<NearbyReportRow[]>`
      SELECT
        id,
        author_id,
        category,
        description,
        status,
        photo_urls,
        verified_count,
        disputed_count,
        expires_at,
        created_at,
        ST_X(location::geometry) AS longitude,
        ST_Y(location::geometry) AS latitude
      FROM reports
      WHERE status != 'REMOVED_SPAM'
        AND expires_at > now()
        AND ST_DWithin(
          location,
          ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography,
          ${radiusMeters}
        )
      ORDER BY created_at DESC
    `;
  }

  async createReport(params: {
    authorId: string;
    category: string;
    description: string | null;
    lat: number;
    lng: number;
    addressId: string;
    photoUrls: string[];
    expiresAt: Date;
  }) {
    const [createdReport] = await this.prisma.$queryRaw<{ id: string }[]>`
      INSERT INTO reports (
        id, author_id, category, description, address_id,
        location, photo_urls, expires_at, status
      )
      VALUES (
        gen_random_uuid(), ${params.authorId}, ${params.category}::"ReportCategory",
        ${params.description}, ${params.addressId},
        ST_SetSRID(ST_MakePoint(${params.lng}, ${params.lat}), 4326)::geography,
        ${params.photoUrls}, ${params.expiresAt}, 'PENDING'::"ReportStatus"
      )
      RETURNING id
    `;

    return createdReport;
  }

  async findExistingVerification(reportId: string, userId: string) {
    return this.prisma.reportVerification.findUnique({
      where: { reportId_userId: { reportId, userId } },
    });
  }

  async recordVerification(reportId: string, userId: string, isUpvote: boolean) {
    return this.prisma.reportVerification.create({
      data: { reportId, userId, isUpvote },
    });
  }

  async incrementVerificationCount(reportId: string, isUpvote: boolean) {
    return this.prisma.report.update({
      where: { id: reportId },
      data: isUpvote
        ? { verifiedCount: { increment: 1 } }
        : { disputedCount: { increment: 1 } },
    });
  }

  async getReportAuthorId(reportId: string): Promise<string | null> {
    const report = await this.prisma.report.findUnique({
      where: { id: reportId },
      select: { authorId: true },
    });

    return report?.authorId ?? null;
  }
}
