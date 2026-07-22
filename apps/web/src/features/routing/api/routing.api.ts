import { RoutePlanRequest, RoutePlanResponse } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const routingApi = {
  async planRoutes(request: RoutePlanRequest): Promise<RoutePlanResponse> {
    const response = await httpClient.post<RoutePlanResponse>("/routing/plan", request);
    return response.data;
  },
};
