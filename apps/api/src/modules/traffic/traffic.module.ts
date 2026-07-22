import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { TRAFFIC_PROVIDER } from "../../providers/traffic/traffic-provider.interface";
import { CommunityTrafficAdapter } from "../../providers/traffic/adapters/community-traffic.adapter";
import { MockTrafficAdapter } from "../../providers/traffic/adapters/mock-traffic.adapter";
import { TrafficController } from "./traffic.controller";
import { TrafficGateway } from "./traffic.gateway";
import { TrafficProcessor } from "./traffic.processor";
import { TrafficService } from "./traffic.service";
import { TRAFFIC_RECOMPUTE_QUEUE } from "./traffic.constants";

@Module({
  imports: [BullModule.registerQueue({ name: TRAFFIC_RECOMPUTE_QUEUE })],
  controllers: [TrafficController],
  providers: [
    TrafficService,
    TrafficGateway,
    TrafficProcessor,
    CommunityTrafficAdapter,
    MockTrafficAdapter,
    {
      provide: TRAFFIC_PROVIDER,
      useFactory: (
        configService: ConfigService,
        communityAdapter: CommunityTrafficAdapter,
        mockAdapter: MockTrafficAdapter,
      ) =>
        configService.get<string>("traffic.dataSource") === "COMMUNITY"
          ? communityAdapter
          : mockAdapter,
      inject: [ConfigService, CommunityTrafficAdapter, MockTrafficAdapter],
    },
  ],
  exports: [TrafficService, TrafficGateway],
})
export class TrafficModule {}
