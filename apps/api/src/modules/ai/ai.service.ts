import { BadGatewayException, Inject, Injectable } from "@nestjs/common";
import {
  DepartureRecommendationResponse,
  departureRecommendationResponseSchema,
  EcoScoreResponse,
  ecoScoreResponseSchema,
  RouteOption,
  RouteRecommendationResponse,
  routeRecommendationResponseSchema,
} from "@smart-traffic/shared";
import { AI_PROVIDER, AIProvider } from "../../providers/ai/ai-provider.interface";
import { AI_SYSTEM_INSTRUCTIONS } from "./ai.prompts";

@Injectable()
export class AiService {
  constructor(@Inject(AI_PROVIDER) private readonly aiProvider: AIProvider) {}

  async recommendRoute(routeOptions: RouteOption[]): Promise<RouteRecommendationResponse> {
    const rawResponse = await this.aiProvider.generateJson({
      systemInstruction: AI_SYSTEM_INSTRUCTIONS.routeRecommendation,
      userPrompt: JSON.stringify(routeOptions),
    });

    return this.parseOrThrow(routeRecommendationResponseSchema, rawResponse);
  }

  async estimateEcoScore(input: {
    distanceMeters: number;
    durationSeconds: number;
    trafficSeverity: string;
  }): Promise<EcoScoreResponse> {
    const rawResponse = await this.aiProvider.generateJson({
      systemInstruction: AI_SYSTEM_INSTRUCTIONS.ecoScore,
      userPrompt: JSON.stringify(input),
    });

    return this.parseOrThrow(ecoScoreResponseSchema, rawResponse);
  }

  async recommendDeparture(input: {
    origin: string;
    destination: string;
    arriveBy: string;
  }): Promise<DepartureRecommendationResponse> {
    const rawResponse = await this.aiProvider.generateJson({
      systemInstruction: AI_SYSTEM_INSTRUCTIONS.departureRecommendation,
      userPrompt: JSON.stringify(input),
    });

    return this.parseOrThrow(departureRecommendationResponseSchema, rawResponse);
  }

  private parseOrThrow<T>(schema: { safeParse: (value: unknown) => { success: boolean; data?: T } }, rawResponse: string): T {
    let parsedJson: unknown;

    try {
      parsedJson = JSON.parse(rawResponse);
    } catch {
      throw new BadGatewayException("AI provider returned malformed JSON");
    }

    const result = schema.safeParse(parsedJson);

    if (!result.success || result.data === undefined) {
      throw new BadGatewayException("AI provider response failed validation");
    }

    return result.data;
  }
}
