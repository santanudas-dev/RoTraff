import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { GEOCODING_PROVIDER } from "../../providers/geocoding/geocoding-provider.interface";
import { NominatimGeocodingAdapter } from "../../providers/geocoding/adapters/nominatim.adapter";
import { GeocodingController } from "./geocoding.controller";
import { GeocodingService } from "./geocoding.service";

@Module({
  imports: [HttpModule],
  controllers: [GeocodingController],
  providers: [
    GeocodingService,
    { provide: GEOCODING_PROVIDER, useClass: NominatimGeocodingAdapter },
  ],
  exports: [GeocodingService],
})
export class GeocodingModule {}
