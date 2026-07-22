import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { CurrentUser } from "../auth/decorators/current-user.decorator";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AuthenticatedUser } from "../auth/strategies/jwt.strategy";
import { startTripSchema, StartTripInput } from "./dto/start-trip.dto";
import { TripsService } from "./trips.service";

@Controller("trips")
@UseGuards(JwtAuthGuard)
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Get("history")
  async history(@CurrentUser() user: AuthenticatedUser) {
    return this.tripsService.listHistory(user.id);
  }

  @Post()
  async start(
    @CurrentUser() user: AuthenticatedUser,
    @Body(new ZodValidationPipe(startTripSchema)) input: StartTripInput,
  ) {
    return this.tripsService.startTrip(user.id, {
      originLat: input.origin.lat,
      originLng: input.origin.lng,
      destinationLat: input.destination.lat,
      destinationLng: input.destination.lng,
      routeType: input.routeType,
      distanceMeters: input.distanceMeters,
      durationSeconds: input.durationSeconds,
      baselineDistanceMeters: input.baselineDistanceMeters,
      baselineDurationSeconds: input.baselineDurationSeconds,
    });
  }

  @Post(":id/complete")
  async complete(@CurrentUser() user: AuthenticatedUser, @Param("id") id: string) {
    await this.tripsService.completeTrip(user.id, id);
  }
}
