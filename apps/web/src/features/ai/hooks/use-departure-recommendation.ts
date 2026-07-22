import { useQuery } from "@tanstack/react-query";
import { aiApi } from "../api/ai.api";

export function useDepartureRecommendation(params: {
  origin: string;
  destination: string;
  arriveBy: string;
} | null) {
  return useQuery({
    queryKey: ["ai", "departure-recommendation", params],
    queryFn: () => aiApi.getDepartureRecommendation(params!),
    enabled: params !== null,
    staleTime: 5 * 60_000,
    retry: false,
  });
}
