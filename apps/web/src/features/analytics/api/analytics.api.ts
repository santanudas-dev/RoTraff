import { AnalyticsSummary } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const analyticsApi = {
  async getSummary(): Promise<AnalyticsSummary> {
    const response = await httpClient.get<AnalyticsSummary>("/analytics/summary");
    return response.data;
  },
};
