import { Controller, Get, Param, Query, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { GeocodingService } from "./geocoding.service";

@Controller("geocoding")
@UseGuards(JwtAuthGuard)
export class GeocodingController {
  constructor(private readonly geocodingService: GeocodingService) {}

  @Get("search")
  async search(@Query("query") query: string, @Query("city") city?: string) {
    return this.geocodingService.search(query, city);
  }

  @Get("reverse")
  async reverse(@Query("lat") lat: string, @Query("lng") lng: string) {
    return this.geocodingService.reverseGeocode(Number.parseFloat(lat), Number.parseFloat(lng));
  }

  @Get("pincode/:code")
  async byPinCode(@Param("code") code: string) {
    return this.geocodingService.searchByPinCode(code);
  }
}
