import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import configuration from "./shared/config/configuration";
import { validateEnv } from "./shared/config/env.validation";
import { PrismaModule } from "./shared/database/prisma.module";
import { RedisModule } from "./shared/redis/redis.module";
import { QueueModule } from "./shared/queue/bullmq.module";
import { AuthModule } from "./modules/auth/auth.module";
import { GeocodingModule } from "./modules/geocoding/geocoding.module";
import { RoutingModule } from "./modules/routing/routing.module";
import { ReportsModule } from "./modules/reports/reports.module";
import { TrafficModule } from "./modules/traffic/traffic.module";
import { AiModule } from "./modules/ai/ai.module";
import { FavoritesModule } from "./modules/favorites/favorites.module";
import { AdminModule } from "./modules/admin/admin.module";
import { UsersModule } from "./modules/users/users.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validate: validateEnv,
    }),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 60_000, limit: 100 }],
    }),
    PrismaModule,
    RedisModule,
    QueueModule,
    AuthModule,
    GeocodingModule,
    RoutingModule,
    ReportsModule,
    TrafficModule,
    AiModule,
    FavoritesModule,
    AdminModule,
    UsersModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
