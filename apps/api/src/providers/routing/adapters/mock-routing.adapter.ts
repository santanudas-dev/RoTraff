import { Injectable } from "@nestjs/common";
import {
  ComputedRoute,
  RoutePlanQuery,
  RoutingProvider,
} from "../routing-provider.interface";
import { haversineDistanceMeters } from "../../../shared/utils/geo.util";

@Injectable()
export class MockRoutingAdapter implements RoutingProvider {
  async planRoutes(query: RoutePlanQuery): Promise<ComputedRoute[]> {
    const distanceMeters = haversineDistanceMeters(query.origin, query.destination);
    const averageUrbanSpeedMetersPerSecond = 8.3;
    const durationSeconds = Math.round(distanceMeters / averageUrbanSpeedMetersPerSecond);

    const straightLineGeometry = {
      type: "LineString" as const,
      coordinates: [
        [query.origin.longitude, query.origin.latitude],
        [query.destination.longitude, query.destination.latitude],
      ] as [number, number][],
    };

    return [
      {
        type: "FASTEST",
        distanceMeters,
        durationSeconds,
        geometry: straightLineGeometry,
      },
      {
        type: "ECO",
        distanceMeters: Math.round(distanceMeters * 0.97),
        durationSeconds: Math.round(durationSeconds * 1.08),
        geometry: straightLineGeometry,
      },
      {
        type: "ALTERNATIVE",
        distanceMeters: Math.round(distanceMeters * 1.15),
        durationSeconds: Math.round(durationSeconds * 1.05),
        geometry: straightLineGeometry,
      },
    ];
  }
}
