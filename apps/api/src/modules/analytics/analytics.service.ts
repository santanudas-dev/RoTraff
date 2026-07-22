import { Injectable } from "@nestjs/common";
import { AnalyticsSummary } from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary(userId: string): Promise<AnalyticsSummary> {
    const aggregate = await this.prisma.trip.aggregate({
      where: { userId },
      _count: { id: true },
      _sum: { fuelSavedMl: true, co2SavedGrams: true },
    });

    const fastestTrips = await this.prisma.trip.findMany({
      where: { userId, routeType: { not: "FASTEST" } },
      select: { durationSeconds: true },
    });

    const totalTimeSavedSeconds = fastestTrips.reduce(
      (accumulator: number, trip: { durationSeconds: number }) =>
        accumulator + Math.max(0, trip.durationSeconds),
      0,
    );

    return {
      totalTrips: aggregate._count.id,
      totalFuelSavedMl: aggregate._sum.fuelSavedMl ?? 0,
      totalCo2SavedGrams: aggregate._sum.co2SavedGrams ?? 0,
      totalTimeSavedSeconds,
    };
  }
}
