import { RouteOption } from "@smart-traffic/shared";
import { formatDistance, formatDuration, formatEta } from "../../../shared/utils/format.util";

const ROUTE_TYPE_LABEL: Record<RouteOption["type"], string> = {
  FASTEST: "Fastest Route",
  ECO: "Eco Route",
  ALTERNATIVE: "Alternative Route",
};

const ROUTE_TYPE_ACCENT: Record<RouteOption["type"], string> = {
  FASTEST: "text-success",
  ECO: "text-eco",
  ALTERNATIVE: "text-text-secondary",
};

interface RouteCardProps {
  route: RouteOption;
  isRecommended: boolean;
  onStartNavigation: (route: RouteOption) => void;
}

export function RouteCard({ route, isRecommended, onStartNavigation }: RouteCardProps) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface-raised p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className={`text-sm font-semibold ${ROUTE_TYPE_ACCENT[route.type]}`}>
          {ROUTE_TYPE_LABEL[route.type]}
        </span>
        {isRecommended ? (
          <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">
            Recommended
          </span>
        ) : null}
      </div>

      <p className="mt-1 text-lg font-semibold text-text-primary">
        {formatDuration(route.durationSeconds)}
        <span className="ml-1.5 text-sm font-normal text-text-secondary">
          · {formatDistance(route.distanceMeters)}
        </span>
      </p>

      <p className="text-sm text-text-tertiary">ETA {formatEta(route.etaAt)}</p>

      {route.ecoScore !== undefined ? (
        <p className="mt-1 text-sm text-eco">Eco Score: {route.ecoScore}/100</p>
      ) : null}

      <button
        type="button"
        onClick={() => onStartNavigation(route)}
        className="mt-3 w-full rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-hover"
      >
        Start Navigation
      </button>
    </div>
  );
}
