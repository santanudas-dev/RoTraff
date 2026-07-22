import { Injectable, ServiceUnavailableException } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";
import { firstValueFrom } from "rxjs";
import {
  ComputedRoute,
  RoutePlanQuery,
  RoutingProvider,
} from "../routing-provider.interface";

interface OsrmRoute {
  distance: number;
  duration: number;
  geometry: { type: "LineString"; coordinates: [number, number][] };
}

interface OsrmResponse {
  code: string;
  routes: OsrmRoute[];
}

@Injectable()
export class OsrmRoutingAdapter implements RoutingProvider {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async planRoutes(query: RoutePlanQuery): Promise<ComputedRoute[]> {
    const baseUrl = this.configService.getOrThrow<string>("osrm.baseUrl");
    const coordinates = `${query.origin.longitude},${query.origin.latitude};${query.destination.longitude},${query.destination.latitude}`;

    try {
      const response = await firstValueFrom(
        this.httpService.get<OsrmResponse>(`${baseUrl}/route/v1/driving/${coordinates}`, {
          params: { alternatives: "true", overview: "full", geometries: "geojson" },
        }),
      );

      if (response.data.code !== "Ok" || response.data.routes.length === 0) {
        throw new ServiceUnavailableException("No route could be computed");
      }

      const [primary, ...alternatives] = response.data.routes;

      const fastest = this.toComputedRoute(primary, "FASTEST");
      const eco = this.toComputedRoute(primary, "ECO", 1.08);
      const alternativeRoutes = alternatives
        .slice(0, 2)
        .map((route) => this.toComputedRoute(route, "ALTERNATIVE"));

      return [fastest, eco, ...alternativeRoutes];
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }
      throw new ServiceUnavailableException("Routing service is temporarily unavailable");
    }
  }

  private toComputedRoute(
    route: OsrmRoute,
    type: ComputedRoute["type"],
    durationMultiplier = 1,
  ): ComputedRoute {
    return {
      type,
      distanceMeters: Math.round(route.distance),
      durationSeconds: Math.round(route.duration * durationMultiplier),
      geometry: route.geometry,
    };
  }
}
