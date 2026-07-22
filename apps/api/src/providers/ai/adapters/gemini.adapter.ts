import { Injectable, ServiceUnavailableException } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { ConfigService } from "@nestjs/config";
import { firstValueFrom } from "rxjs";
import { AIGenerationRequest, AIProvider } from "../ai-provider.interface";

interface GeminiResponse {
  candidates: Array<{
    content: { parts: Array<{ text: string }> };
  }>;
}

@Injectable()
export class GeminiAdapter implements AIProvider {
  private readonly baseUrl =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async generateJson(request: AIGenerationRequest): Promise<string> {
    const apiKey = this.configService.getOrThrow<string>("gemini.apiKey");

    try {
      const response = await firstValueFrom(
        this.httpService.post<GeminiResponse>(
          this.baseUrl,
          {
            systemInstruction: { parts: [{ text: request.systemInstruction }] },
            contents: [{ parts: [{ text: request.userPrompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          },
          { params: { key: apiKey } },
        ),
      );

      const text = response.data.candidates[0]?.content.parts[0]?.text;

      if (!text) {
        throw new ServiceUnavailableException("AI provider returned an empty response");
      }

      return text;
    } catch (error) {
      if (error instanceof ServiceUnavailableException) {
        throw error;
      }
      throw new ServiceUnavailableException("AI provider is temporarily unavailable");
    }
  }
}
