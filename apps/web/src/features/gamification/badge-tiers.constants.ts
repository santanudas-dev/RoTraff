export interface BadgeTier {
  minTrustScore: number;
  name: string;
  icon: string;
}

export const BADGE_TIERS: BadgeTier[] = [
  { minTrustScore: 0, name: "Newcomer", icon: "🌱" },
  { minTrustScore: 25, name: "Contributor", icon: "🚦" },
  { minTrustScore: 100, name: "Trusted Reporter", icon: "🛡️" },
  { minTrustScore: 300, name: "Road Guardian", icon: "🏆" },
];

export function resolveBadgeTier(trustScore: number): BadgeTier {
  return [...BADGE_TIERS].reverse().find((tier) => trustScore >= tier.minTrustScore) ?? BADGE_TIERS[0];
}
