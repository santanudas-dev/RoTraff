export interface AIGenerationRequest {
  systemInstruction: string;
  userPrompt: string;
}

export const AI_PROVIDER = Symbol("AI_PROVIDER");

export interface AIProvider {
  generateJson(request: AIGenerationRequest): Promise<string>;
}
