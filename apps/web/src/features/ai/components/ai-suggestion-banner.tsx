import { useState } from "react";
import { DepartureRecommendationResponse } from "@smart-traffic/shared";

interface AiSuggestionBannerProps {
  recommendation: DepartureRecommendationResponse | undefined;
  isLoading: boolean;
}

export function AiSuggestionBanner({ recommendation, isLoading }: AiSuggestionBannerProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed || isLoading || !recommendation) {
    return null;
  }

  return (
    <div className="flex items-start gap-3 rounded-lg border border-brand/20 bg-brand/5 p-3">
      <SparkleIcon />

      <div className="flex-1">
        <p className="text-sm font-medium text-text-primary">Smart Departure</p>
        <p className="text-sm text-text-secondary">{recommendation.reasoning}</p>
      </div>

      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        aria-label="Dismiss suggestion"
        className="text-text-tertiary transition hover:text-text-secondary"
      >
        <CloseIcon />
      </button>
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0 text-brand">
      <path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
