import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../shared/database/prisma.service";
import {
  BoundingBox,
  TrafficProvider,
  TrafficSegmentReading,
  TrafficSeverityLevel,
} from "../traffic-provider.interface";

export interface TrafficSegmentRow {
  id: string;
  road_name: string;
  severity: TrafficSeverityLevel;
  average_speed_kph: number | null;
  path_geojson: { coordinates: [number, number][] };
}

@Injectable()
export class CommunityTrafficAdapter implements TrafficProvider {
  constructor(private readonly prisma: PrismaService) {}

  async getSegmentsInBounds(bounds: BoundingBox): Promise<TrafficSegmentReading[]> {
    const rows = await this.prisma.$queryRaw<TrafficSegmentRow[]>`
      SELECT
        id,
        road_name,
        severity,
        average_speed_kph,
        ST_AsGeoJSON(path)::json AS path_geojson
      FROM traffic_segments
      WHERE ST_Intersects(
        path,
        ST_MakeEnvelope(${bounds.minLng}, ${bounds.minLat}, ${bounds.maxLng}, ${bounds.maxLat}, 4326)
      )
    `;

    return rows.map((row: TrafficSegmentRow) => ({
      segmentId: row.id,
      roadName: row.road_name,
      severity: row.severity,
      averageSpeedKph: row.average_speed_kph,
      path: row.path_geojson.coordinates,
    }));
  }

  async getSeverityNear(lat: number, lng: number): Promise<TrafficSeverityLevel> {
    const rows = await this.prisma.$queryRaw<{ severity: TrafficSeverityLevel }[]>`
      SELECT severity
      FROM traffic_segments
      WHERE ST_DWithin(
        path::geography,
        ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography,
        500
      )
      ORDER BY ST_Distance(
        path::geography,
        ST_SetSRID(ST_MakePoint(${lng}, ${lat}), 4326)::geography
      )
      LIMIT 1
    `;

    return rows[0]?.severity ?? "LOW";
  }
}
