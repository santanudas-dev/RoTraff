export type TrafficSeverityLevel = "LOW" | "MODERATE" | "HEAVY" | "SEVERE";

export interface BoundingBox {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

export interface TrafficSegmentReading {
  segmentId: string;
  roadName: string;
  severity: TrafficSeverityLevel;
  averageSpeedKph: number | null;
  path: [number, number][];
}

export const TRAFFIC_PROVIDER = Symbol("TRAFFIC_PROVIDER");

export interface TrafficProvider {
  getSegmentsInBounds(bounds: BoundingBox): Promise<TrafficSegmentReading[]>;
  getSeverityNear(lat: number, lng: number): Promise<TrafficSeverityLevel>;
}
