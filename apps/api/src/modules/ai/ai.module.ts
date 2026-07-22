import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { AI_PROVIDER } from "../../providers/ai/ai-provider.interface";
import { GeminiAdapter } from "../../providers/ai/adapters/gemini.adapter";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.service";

@Module({
  imports: [HttpModule],
  controllers: [AiController],
  providers: [AiService, { provide: AI_PROVIDER, useClass: GeminiAdapter }],
  exports: [AiService],
})
export class AiModule {}
