import { useState } from "react";
import { Report } from "@smart-traffic/shared";
import { useVerifyReport } from "../hooks/use-verify-report";

interface IncidentVerifyCardProps {
  report: Report;
}

export function IncidentVerifyCard({ report }: IncidentVerifyCardProps) {
  const [hasVoted, setHasVoted] = useState(false);
  const verifyReport = useVerifyReport();

  const handleVote = (isUpvote: boolean) => {
    verifyReport.mutate(
      { reportId: report.id, isUpvote },
      { onSuccess: () => setHasVoted(true) },
    );
  };

  return (
    <div className="rounded-lg border border-border-subtle bg-surface-raised p-3">
      <p className="text-sm font-medium text-text-primary">{report.category}</p>
      {report.description ? (
        <p className="mt-0.5 text-sm text-text-secondary">{report.description}</p>
      ) : null}

      <div className="mt-2 flex items-center gap-3 text-xs text-text-tertiary">
        <span>{report.verifiedCount} confirmed</span>
        <span>{report.disputedCount} disputed</span>
      </div>

      {hasVoted ? (
        <p className="mt-2 text-xs text-success">Thanks for verifying</p>
      ) : (
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => handleVote(true)}
            disabled={verifyReport.isPending}
            className="flex-1 rounded-md bg-success/10 px-3 py-1.5 text-xs font-medium text-success transition hover:bg-success/20 disabled:opacity-50"
          >
            Still there
          </button>
          <button
            type="button"
            onClick={() => handleVote(false)}
            disabled={verifyReport.isPending}
            className="flex-1 rounded-md bg-danger/10 px-3 py-1.5 text-xs font-medium text-danger transition hover:bg-danger/20 disabled:opacity-50"
          >
            Not there
          </button>
        </div>
      )}
    </div>
  );
}
