import { StatCard } from "../../../shared/ui/molecules/stat-card";
import { useAnalyticsSummary } from "../hooks/use-analytics-summary";
import { formatDuration } from "../../../shared/utils/format.util";

export function AnalyticsPage() {
  const { data: summary, isLoading } = useAnalyticsSummary();

  return (
    <div className="flex min-h-screen flex-col gap-6 bg-surface-sunken p-6">
      <h1 className="text-2xl font-semibold text-text-primary">Your Impact</h1>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Trips Taken" value={isLoading ? "—" : summary?.totalTrips ?? 0} />
        <StatCard
          label="Fuel Saved"
          value={isLoading ? "—" : `${((summary?.totalFuelSavedMl ?? 0) / 1000).toFixed(1)} L`}
        />
        <StatCard
          label="CO₂ Saved"
          value={isLoading ? "—" : `${((summary?.totalCo2SavedGrams ?? 0) / 1000).toFixed(1)} kg`}
        />
        <StatCard
          label="Time Saved"
          value={isLoading ? "—" : formatDuration(summary?.totalTimeSavedSeconds ?? 0)}
        />
      </div>
    </div>
  );
}
