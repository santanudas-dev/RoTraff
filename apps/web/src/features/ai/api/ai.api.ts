import { DepartureRecommendationResponse } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const aiApi = {
  async getDepartureRecommendation(params: {
    origin: string;
    destination: string;
    arriveBy: string;
  }): Promise<DepartureRecommendationResponse> {
    const response = await httpClient.get<DepartureRecommendationResponse>(
      "/ai/departure-recommendation",
      { params },
    );
    return response.data;
  },
};
