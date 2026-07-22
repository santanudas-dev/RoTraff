import { BadGatewayException } from "@nestjs/common";
import { describe, expect, it, vi } from "vitest";
import { AIProvider } from "../../providers/ai/ai-provider.interface";
import { AiService } from "./ai.service";

function createAiServiceWithMockProvider(mockResponse: string): AiService {
  const mockProvider: AIProvider = {
    generateJson: vi.fn().mockResolvedValue(mockResponse),
  };

  return new AiService(mockProvider);
}

describe("AiService.recommendRoute", () => {
  const sampleRoutes = [
    {
      type: "FASTEST" as const,
      distanceMeters: 5000,
      durationSeconds: 600,
      etaAt: new Date().toISOString(),
      geometry: { type: "LineString" as const, coordinates: [[0, 0]] as [number, number][] },
    },
  ];

  it("returns validated data when the AI response matches the schema", async () => {
    const service = createAiServiceWithMockProvider(
      JSON.stringify({ recommendedIndex: 0, reasoning: "Fastest option available" }),
    );

    const result = await service.recommendRoute(sampleRoutes);
    expect(result.recommendedIndex).toBe(0);
  });

  it("throws BadGatewayException when the AI response is not valid JSON", async () => {
    const service = createAiServiceWithMockProvider("not json at all");
    await expect(service.recommendRoute(sampleRoutes)).rejects.toThrow(BadGatewayException);
  });

  it("throws BadGatewayException when the AI response is valid JSON but violates the schema", async () => {
    const service = createAiServiceWithMockProvider(
      JSON.stringify({ recommendedIndex: "not-a-number" }),
    );

    await expect(service.recommendRoute(sampleRoutes)).rejects.toThrow(BadGatewayException);
  });

  it("throws BadGatewayException when the AI response contains extra unexpected fields but is missing required ones", async () => {
    const service = createAiServiceWithMockProvider(
      JSON.stringify({ maliciousField: "<script>alert(1)</script>" }),
    );

    await expect(service.recommendRoute(sampleRoutes)).rejects.toThrow(BadGatewayException);
  });
});
