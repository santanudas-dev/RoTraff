import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapCanvas } from "../../map/components/map-canvas";
import { RouteLine } from "../components/route-line";
import { useNavigationStore } from "../store/navigation.store";
import { useTheme } from "../../../app/providers/theme-provider";
import { formatDistance, formatDuration } from "../../../shared/utils/format.util";

export function NavigationPage() {
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const activeRoute = useNavigationStore((state) => state.activeRoute);
  const endNavigation = useNavigationStore((state) => state.endNavigation);

  useEffect(() => {
    setTheme("driving");
    return () => setTheme("system");
  }, [setTheme]);

  useEffect(() => {
    if (!activeRoute) {
      navigate("/", { replace: true });
    }
  }, [activeRoute, navigate]);

  if (!activeRoute) {
    return null;
  }

  const handleExit = () => {
    endNavigation();
    navigate("/", { replace: true });
  };

  return (
    <div className="relative h-screen w-screen bg-surface-base">
      <MapCanvas>
        <RouteLine route={activeRoute} />
      </MapCanvas>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center p-4">
        <div className="pointer-events-auto flex w-full max-w-lg items-center gap-4 rounded-lg bg-surface-raised/95 p-5 shadow-lg backdrop-blur-md">
          <ArrowIcon />
          <div className="flex-1">
            <p className="text-2xl font-semibold text-text-primary">
              Continue toward destination
            </p>
            <p className="text-lg text-text-secondary">
              {formatDistance(activeRoute.distanceMeters)} remaining
            </p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-4">
        <div className="pointer-events-auto flex w-full max-w-lg items-center justify-between rounded-lg bg-surface-raised/95 p-4 shadow-lg backdrop-blur-md">
          <div>
            <p className="text-sm text-text-secondary">ETA</p>
            <p className="text-xl font-semibold text-text-primary">
              {formatDuration(activeRoute.durationSeconds)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleExit}
            className="rounded-full bg-danger px-6 py-3 text-base font-medium text-white transition hover:opacity-90"
          >
            End
          </button>
        </div>
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      className="h-10 w-10 shrink-0 -rotate-45 text-brand"
    >
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}
