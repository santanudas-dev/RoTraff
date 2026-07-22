import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ROUTING_PROVIDER } from "../../providers/routing/routing-provider.interface";
import { OsrmRoutingAdapter } from "../../providers/routing/adapters/osrm.adapter";
import { MockRoutingAdapter } from "../../providers/routing/adapters/mock-routing.adapter";
import { AiModule } from "../ai/ai.module";
import { RoutingController } from "./routing.controller";
import { RoutingService } from "./routing.service";

@Module({
  imports: [HttpModule, AiModule],
  controllers: [RoutingController],
  providers: [
    RoutingService,
    OsrmRoutingAdapter,
    MockRoutingAdapter,
    {
      provide: ROUTING_PROVIDER,
      useFactory: (
        configService: ConfigService,
        osrmAdapter: OsrmRoutingAdapter,
        mockAdapter: MockRoutingAdapter,
      ) => (configService.get<string>("osrm.baseUrl") ? osrmAdapter : mockAdapter),
      inject: [ConfigService, OsrmRoutingAdapter, MockRoutingAdapter],
    },
  ],
  exports: [RoutingService],
})
export class RoutingModule {}
