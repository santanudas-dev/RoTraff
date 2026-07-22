import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { TrafficService } from "./traffic.service";

@Controller("traffic")
@UseGuards(JwtAuthGuard)
export class TrafficController {
  constructor(private readonly trafficService: TrafficService) {}

  @Get("segments")
  async segments(@Query("bbox") bbox: string) {
    const [minLat, minLng, maxLat, maxLng] = bbox.split(",").map(Number.parseFloat);
    return this.trafficService.getSegmentsInBounds({ minLat, minLng, maxLat, maxLng });
  }

  @Get("prediction")
  async prediction(@Query("lat") lat: string, @Query("lng") lng: string) {
    return this.trafficService.predictSeverity(Number.parseFloat(lat), Number.parseFloat(lng));
  }
}
