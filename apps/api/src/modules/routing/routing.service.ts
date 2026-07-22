import { Inject, Injectable, Logger } from "@nestjs/common";
import { RoutePlanRequest, RoutePlanResponse } from "@smart-traffic/shared";
import {
  ROUTING_PROVIDER,
  RoutingProvider,
} from "../../providers/routing/routing-provider.interface";
import { AiService } from "../ai/ai.service";

@Injectable()
export class RoutingService {
  private readonly logger = new Logger(RoutingService.name);

  constructor(
    @Inject(ROUTING_PROVIDER) private readonly routingProvider: RoutingProvider,
    private readonly aiService: AiService,
  ) {}

  async planRoutes(request: RoutePlanRequest): Promise<RoutePlanResponse> {
    const computedRoutes = await this.routingProvider.planRoutes({
      origin: { latitude: request.origin.lat, longitude: request.origin.lng },
      destination: { latitude: request.destination.lat, longitude: request.destination.lng },
      avoidTolls: request.preferences?.avoidTolls,
    });

    const now = Date.now();

    const routes: RoutePlanResponse["routes"] = computedRoutes.map((route) => ({
      type: route.type,
      distanceMeters: route.distanceMeters,
      durationSeconds: route.durationSeconds,
      etaAt: new Date(now + route.durationSeconds * 1000).toISOString(),
      ecoScore: route.type === "ECO" ? this.estimateEcoScore(route.distanceMeters) : undefined,
      geometry: route.geometry,
    }));

    const fastestIndex = routes.findIndex((route) => route.type === "FASTEST");
    const fallbackIndex = fastestIndex === -1 ? 0 : fastestIndex;

    const recommendedRouteIndex = await this.resolveRecommendedIndex(routes, fallbackIndex);

    return { routes, recommendedRouteIndex };
  }

  private async resolveRecommendedIndex(
    routes: RoutePlanResponse["routes"],
    fallbackIndex: number,
  ): Promise<number> {
    try {
      const recommendation = await this.aiService.recommendRoute(routes);

      if (recommendation.recommendedIndex >= 0 && recommendation.recommendedIndex < routes.length) {
        return recommendation.recommendedIndex;
      }

      return fallbackIndex;
    } catch (error) {
      this.logger.warn("AI route recommendation unavailable, falling back to fastest route", error);
      return fallbackIndex;
    }
  }

  private estimateEcoScore(distanceMeters: number): number {
    const baselineScore = 100;
    const penaltyPerKilometer = 1.5;
    const distanceKilometers = distanceMeters / 1000;

    return Math.max(0, Math.round(baselineScore - distanceKilometers * penaltyPerKilometer));
  }
}
