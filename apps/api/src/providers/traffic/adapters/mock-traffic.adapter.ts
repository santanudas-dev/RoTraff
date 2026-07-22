import { Injectable } from "@nestjs/common";
import {
  BoundingBox,
  TrafficProvider,
  TrafficSegmentReading,
  TrafficSeverityLevel,
} from "../traffic-provider.interface";

const SEVERITY_CYCLE: TrafficSeverityLevel[] = ["LOW", "MODERATE", "HEAVY", "SEVERE"];

@Injectable()
export class MockTrafficAdapter implements TrafficProvider {
  async getSegmentsInBounds(bounds: BoundingBox): Promise<TrafficSegmentReading[]> {
    const latitudeMidpoint = (bounds.minLat + bounds.maxLat) / 2;
    const longitudeMidpoint = (bounds.minLng + bounds.maxLng) / 2;

    return SEVERITY_CYCLE.map((severity, index) => ({
      segmentId: `mock-segment-${index}`,
      roadName: `Mock Road ${index + 1}`,
      severity,
      averageSpeedKph: 60 - index * 15,
      path: [
        [longitudeMidpoint - 0.01 * (index + 1), latitudeMidpoint - 0.005],
        [longitudeMidpoint + 0.01 * (index + 1), latitudeMidpoint + 0.005],
      ],
    }));
  }

  async getSeverityNear(): Promise<TrafficSeverityLevel> {
    const randomIndex = Math.floor(Math.random() * SEVERITY_CYCLE.length);
    return SEVERITY_CYCLE[randomIndex];
  }
}
