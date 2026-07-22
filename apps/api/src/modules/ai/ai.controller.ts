import { Body, Controller, Get, Post, Query, UseGuards } from "@nestjs/common";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AiService } from "./ai.service";
import {
  EcoScoreRequest,
  ecoScoreRequestSchema,
  RecommendRouteRequest,
  recommendRouteRequestSchema,
} from "./dto/ai.dto";

@Controller("ai")
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post("recommend-route")
  async recommendRoute(
    @Body(new ZodValidationPipe(recommendRouteRequestSchema)) body: RecommendRouteRequest,
  ) {
    return this.aiService.recommendRoute(body.routeOptions);
  }

  @Post("eco-score")
  async ecoScore(@Body(new ZodValidationPipe(ecoScoreRequestSchema)) body: EcoScoreRequest) {
    return this.aiService.estimateEcoScore(body);
  }

  @Get("departure-recommendation")
  async departureRecommendation(
    @Query("origin") origin: string,
    @Query("destination") destination: string,
    @Query("arriveBy") arriveBy: string,
  ) {
    return this.aiService.recommendDeparture({ origin, destination, arriveBy });
  }
}
