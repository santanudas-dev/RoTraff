import { GeoPoint } from "../geocoding/geocoding-provider.interface";

export type RouteType = "FASTEST" | "ECO" | "ALTERNATIVE";

export interface RouteGeometry {
  type: "LineString";
  coordinates: [number, number][];
}

export interface ComputedRoute {
  type: RouteType;
  distanceMeters: number;
  durationSeconds: number;
  geometry: RouteGeometry;
}

export interface RoutePlanQuery {
  origin: GeoPoint;
  destination: GeoPoint;
  avoidTolls?: boolean;
}

export const ROUTING_PROVIDER = Symbol("ROUTING_PROVIDER");

export interface RoutingProvider {
  planRoutes(query: RoutePlanQuery): Promise<ComputedRoute[]>;
}
