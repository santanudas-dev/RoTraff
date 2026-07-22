import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { PrismaService } from "../../shared/database/prisma.service";
import { TrafficGateway } from "./traffic.gateway";
import { TRAFFIC_RECOMPUTE_QUEUE } from "./traffic.constants";

interface RecomputeJobData {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

@Processor(TRAFFIC_RECOMPUTE_QUEUE)
export class TrafficProcessor extends WorkerHost {
  constructor(
    private readonly prisma: PrismaService,
    private readonly trafficGateway: TrafficGateway,
  ) {
    super();
  }

  async process(job: Job<RecomputeJobData>): Promise<void> {
    const bounds = job.data;

    const segments = await this.prisma.$queryRaw<
      { id: string; road_name: string; severity: string; average_speed_kph: number | null; path_geojson: { coordinates: [number, number][] } }[]
    >`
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

    for (const segment of segments) {
      this.trafficGateway.broadcastSegmentUpdate(bounds, {
        segmentId: segment.id,
        roadName: segment.road_name,
        severity: segment.severity as "LOW" | "MODERATE" | "HEAVY" | "SEVERE",
        averageSpeedKph: segment.average_speed_kph,
        path: segment.path_geojson.coordinates,
      });
    }
  }
}
