import { Module } from "@nestjs/common";
import { AnalyticsController } from "./analytics.controller";
import { AnalyticsService } from "./analytics.service";
import { TripsController } from "./trips.controller";
import { TripsService } from "./trips.service";

@Module({
  controllers: [AnalyticsController, TripsController],
  providers: [AnalyticsService, TripsService],
})
export class AnalyticsModule {}
