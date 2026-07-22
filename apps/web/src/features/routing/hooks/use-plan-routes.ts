import { useMutation } from "@tanstack/react-query";
import { RoutePlanRequest } from "@smart-traffic/shared";
import { routingApi } from "../api/routing.api";

export function usePlanRoutes() {
  return useMutation({
    mutationFn: (request: RoutePlanRequest) => routingApi.planRoutes(request),
  });
}
