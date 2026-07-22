import { useTrustScore } from "../hooks/use-trust-score";
import { resolveBadgeTier } from "../badge-tiers.constants";

export function TrustBadge() {
  const { data, isLoading } = useTrustScore();

  if (isLoading || !data) {
    return null;
  }

  const tier = resolveBadgeTier(data.trustScore);

  return (
    <div className="flex items-center gap-2 rounded-full border border-border-default bg-surface-raised px-3 py-1.5">
      <span className="text-base">{tier.icon}</span>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-medium text-text-primary">{tier.name}</span>
        <span className="text-xs text-text-tertiary">{data.trustScore} points</span>
      </div>
    </div>
  );
}
