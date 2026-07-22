import { Body, Controller, Post, UseGuards } from "@nestjs/common";
import { routePlanRequestSchema, RoutePlanRequest } from "@smart-traffic/shared";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RoutingService } from "./routing.service";

@Controller("routing")
@UseGuards(JwtAuthGuard)
export class RoutingController {
  constructor(private readonly routingService: RoutingService) {}

  @Post("plan")
  async plan(
    @Body(new ZodValidationPipe(routePlanRequestSchema)) request: RoutePlanRequest,
  ) {
    return this.routingService.planRoutes(request);
  }
}
