import { Injectable, NotFoundException } from "@nestjs/common";
import { Trip as PrismaTrip } from "@prisma/client";
import { RouteType, Trip } from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";
import {
  AVERAGE_CO2_GRAMS_PER_KM,
  AVERAGE_FUEL_CONSUMPTION_ML_PER_KM,
} from "./analytics.constants";

interface StartTripInput {
  originLat: number;
  originLng: number;
  destinationLat: number;
  destinationLng: number;
  routeType: RouteType;
  distanceMeters: number;
  durationSeconds: number;
  baselineDistanceMeters: number;
  baselineDurationSeconds: number;
}

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  async startTrip(userId: string, input: StartTripInput): Promise<{ id: string }> {
    const distanceDeltaKm = (input.baselineDistanceMeters - input.distanceMeters) / 1000;
    const timeDeltaSeconds = input.baselineDurationSeconds - input.durationSeconds;

    const fuelSavedMl =
      input.routeType === "ECO"
        ? Math.round(distanceDeltaKm * AVERAGE_FUEL_CONSUMPTION_ML_PER_KM)
        : 0;

    const co2SavedGrams =
      input.routeType === "ECO"
        ? Math.round(distanceDeltaKm * AVERAGE_CO2_GRAMS_PER_KM)
        : Math.max(0, Math.round((timeDeltaSeconds / 3600) * AVERAGE_CO2_GRAMS_PER_KM));

    const trip = await this.prisma.trip.create({
      data: {
        userId,
        originLat: input.originLat,
        originLng: input.originLng,
        destinationLat: input.destinationLat,
        destinationLng: input.destinationLng,
        routeType: input.routeType,
        distanceMeters: input.distanceMeters,
        durationSeconds: input.durationSeconds,
        fuelSavedMl,
        co2SavedGrams,
        startedAt: new Date(),
      },
    });

    return { id: trip.id };
  }

  async completeTrip(userId: string, tripId: string): Promise<void> {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });

    if (!trip || trip.userId !== userId) {
      throw new NotFoundException("Trip not found");
    }

    await this.prisma.trip.update({ where: { id: tripId }, data: { completedAt: new Date() } });
  }

  async listHistory(userId: string): Promise<Trip[]> {
    const trips = await this.prisma.trip.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return trips.map((trip: PrismaTrip) => ({
      id: trip.id,
      routeType: trip.routeType,
      distanceMeters: trip.distanceMeters,
      durationSeconds: trip.durationSeconds,
      fuelSavedMl: trip.fuelSavedMl,
      co2SavedGrams: trip.co2SavedGrams,
      startedAt: trip.startedAt.toISOString(),
      completedAt: trip.completedAt?.toISOString() ?? null,
    }));
  }
}
