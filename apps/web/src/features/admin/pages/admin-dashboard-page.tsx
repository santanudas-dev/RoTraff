import { StatCard } from "../../../shared/ui/molecules/stat-card";
import { useDashboardStats } from "../hooks/use-admin-dashboard";
import { PendingReportsTable } from "../components/pending-reports-table";

export function AdminDashboardPage() {
  const { data: stats, isLoading } = useDashboardStats();

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Users" value={isLoading ? "—" : stats?.totalUsers ?? 0} />
        <StatCard label="Reports" value={isLoading ? "—" : stats?.totalReports ?? 0} />
        <StatCard label="Active Incidents" value={isLoading ? "—" : stats?.activeIncidents ?? 0} />
        <StatCard label="Reports Today" value={isLoading ? "—" : stats?.reportsToday ?? 0} />
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-text-primary">Pending Reports Queue</h2>
        <PendingReportsTable />
      </div>
    </div>
  );
}
