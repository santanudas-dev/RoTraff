import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AddressSuggestion, FavoritePlace, RouteOption } from "@smart-traffic/shared";
import { MapCanvas } from "../../map/components/map-canvas";
import { DestinationSearchBar } from "../../map/components/destination-search-bar";
import { useMapViewStore } from "../../map/store/map-view.store";
import { usePlanRoutes } from "../../routing/hooks/use-plan-routes";
import { RoutePlannerPanel } from "../../routing/components/route-planner-panel";
import { TrafficLayer } from "../../traffic/components/traffic-layer";
import { useLiveTrafficSocket } from "../../traffic/hooks/use-live-traffic-socket";
import { FavoritesRow } from "../../favorites/components/favorites-row";
import { useNavigationStore } from "../../routing/store/navigation.store";

export function HomePage() {
  const navigate = useNavigate();
  const currentLocation = useMapViewStore((state) => state.currentLocation);
  const center = useMapViewStore((state) => state.center);
  const planRoutes = usePlanRoutes();
  const startNavigation = useNavigationStore((state) => state.startNavigation);
  const [selectedDestinationText, setSelectedDestinationText] = useState<string | null>(null);
  const [pendingAddress, setPendingAddress] = useState<AddressSuggestion | null>(null);

  useLiveTrafficSocket({
    minLat: center.lat - 0.1,
    minLng: center.lng - 0.1,
    maxLat: center.lat + 0.1,
    maxLng: center.lng + 0.1,
  });

  const planRouteTo = (destination: { lat: number; lng: number }) => {
    if (!currentLocation) {
      return;
    }

    planRoutes.mutate({ origin: currentLocation, destination });
  };

  const handleDestinationSelected = (suggestion: AddressSuggestion) => {
    setSelectedDestinationText(suggestion.formattedText);
    setPendingAddress(suggestion);
    planRouteTo(suggestion.location);
  };

  const handleFavoriteSelected = (favorite: FavoritePlace) => {
    setSelectedDestinationText(favorite.address.formattedText);
    setPendingAddress(null);
    planRouteTo(favorite.address.location);
  };

  const handleStartNavigation = (route: RouteOption) => {
    startNavigation(route);
    navigate("/navigation");
  };

  const departureQueryParams =
    currentLocation && selectedDestinationText
      ? {
          origin: `${currentLocation.lat},${currentLocation.lng}`,
          destination: selectedDestinationText,
          arriveBy: new Date(Date.now() + 60 * 60_000).toISOString(),
        }
      : null;

  return (
    <div className="relative h-screen w-screen">
      <MapCanvas>
        <TrafficLayer />
      </MapCanvas>

      <div className="pointer-events-none absolute inset-x-0 top-4 flex justify-center px-4">
        <div className="pointer-events-auto">
          <DestinationSearchBar onDestinationSelected={handleDestinationSelected} />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 max-h-[60vh] overflow-y-auto rounded-t-lg border-t border-border-subtle bg-surface-raised p-4 shadow-lg">
        <div className="mb-4">
          <FavoritesRow onSelectFavorite={handleFavoriteSelected} pendingAddress={pendingAddress} />
        </div>

        <RoutePlannerPanel
          routes={planRoutes.data?.routes ?? []}
          recommendedRouteIndex={planRoutes.data?.recommendedRouteIndex ?? 0}
          isLoading={planRoutes.isPending}
          departureQueryParams={departureQueryParams}
          onStartNavigation={handleStartNavigation}
        />
      </div>
    </div>
  );
}
