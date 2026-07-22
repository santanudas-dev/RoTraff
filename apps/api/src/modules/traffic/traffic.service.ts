import { Inject, Injectable } from "@nestjs/common";
import {
  BoundingBox,
  TRAFFIC_PROVIDER,
  TrafficProvider,
  TrafficSegmentReading,
} from "../../providers/traffic/traffic-provider.interface";

const HEURISTIC_PREDICTION_CONFIDENCE = 0.6;

@Injectable()
export class TrafficService {
  constructor(
    @Inject(TRAFFIC_PROVIDER) private readonly trafficProvider: TrafficProvider,
  ) {}

  async getSegmentsInBounds(bounds: BoundingBox): Promise<TrafficSegmentReading[]> {
    return this.trafficProvider.getSegmentsInBounds(bounds);
  }

  async predictSeverity(lat: number, lng: number) {
    const currentSeverity = await this.trafficProvider.getSeverityNear(lat, lng);

    return {
      predictedSeverity: currentSeverity,
      confidence: HEURISTIC_PREDICTION_CONFIDENCE,
    };
  }
}
