import { RouteOption } from "@smart-traffic/shared";
import { RouteCard } from "./route-card";
import { AiSuggestionBanner } from "../../ai/components/ai-suggestion-banner";
import { useDepartureRecommendation } from "../../ai/hooks/use-departure-recommendation";

interface RoutePlannerPanelProps {
  routes: RouteOption[];
  recommendedRouteIndex: number;
  isLoading: boolean;
  departureQueryParams: { origin: string; destination: string; arriveBy: string } | null;
  onStartNavigation: (route: RouteOption) => void;
}

export function RoutePlannerPanel({
  routes,
  recommendedRouteIndex,
  isLoading,
  departureQueryParams,
  onStartNavigation,
}: RoutePlannerPanelProps) {
  const departureRecommendation = useDepartureRecommendation(departureQueryParams);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[0, 1, 2].map((skeletonIndex) => (
          <div
            key={skeletonIndex}
            className="h-28 animate-pulse rounded-lg bg-surface-sunken"
          />
        ))}
      </div>
    );
  }

  if (routes.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-text-secondary">
        Search a destination to see route options
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <AiSuggestionBanner
        recommendation={departureRecommendation.data}
        isLoading={departureRecommendation.isFetching}
      />

      {routes.map((route, index) => (
        <RouteCard
          key={route.type}
          route={route}
          isRecommended={index === recommendedRouteIndex}
          onStartNavigation={onStartNavigation}
        />
      ))}
    </div>
  );
}
