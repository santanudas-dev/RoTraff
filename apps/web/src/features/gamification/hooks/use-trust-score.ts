import { useQuery } from "@tanstack/react-query";
import { httpClient } from "../../../shared/lib/http-client";

interface TrustScoreResponse {
  trustScore: number;
  badge: string;
}

export function useTrustScore() {
  return useQuery({
    queryKey: ["users", "trust-score"],
    queryFn: async () => {
      const response = await httpClient.get<TrustScoreResponse>("/users/me/trust-score");
      return response.data;
    },
  });
}
