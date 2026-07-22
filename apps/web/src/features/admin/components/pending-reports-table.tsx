import { usePendingReports, useUpdateReportStatus } from "../hooks/use-admin-dashboard";

export function PendingReportsTable() {
  const { data, isLoading } = usePendingReports(1);
  const updateStatus = useUpdateReportStatus();

  if (isLoading) {
    return <div className="h-64 animate-pulse rounded-lg bg-surface-sunken" />;
  }

  if (!data || data.data.length === 0) {
    return (
      <div className="rounded-lg border border-border-subtle bg-surface-raised p-8 text-center text-sm text-text-secondary">
        No pending reports
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-raised">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border-subtle bg-surface-sunken text-text-secondary">
          <tr>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Reporter</th>
            <th className="px-4 py-3 font-medium">Submitted</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.data.map((report) => (
            <tr key={report.id} className="border-b border-border-subtle last:border-0">
              <td className="px-4 py-3 text-text-primary">{report.category}</td>
              <td className="px-4 py-3 text-text-secondary">{report.author.fullName}</td>
              <td className="px-4 py-3 text-text-tertiary">
                {new Date(report.createdAt).toLocaleDateString("en-IN")}
              </td>
              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateStatus.mutate({ id: report.id, status: "VERIFIED" })}
                    className="rounded-md bg-success/10 px-3 py-1 text-xs font-medium text-success transition hover:bg-success/20"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateStatus.mutate({ id: report.id, status: "REMOVED_SPAM" })}
                    className="rounded-md bg-danger/10 px-3 py-1 text-xs font-medium text-danger transition hover:bg-danger/20"
                  >
                    Remove
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
