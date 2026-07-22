import { Module } from "@nestjs/common";
import { GeocodingModule } from "../geocoding/geocoding.module";
import { AddressesModule } from "../addresses/addresses.module";
import { ReportsController } from "./reports.controller";
import { ReportsGateway } from "./reports.gateway";
import { ReportsRepository } from "./reports.repository";
import { ReportsService } from "./reports.service";

@Module({
  imports: [GeocodingModule, AddressesModule],
  controllers: [ReportsController],
  providers: [ReportsService, ReportsRepository, ReportsGateway],
  exports: [ReportsService],
})
export class ReportsModule {}
