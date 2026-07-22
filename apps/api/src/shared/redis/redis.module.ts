import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

export const REDIS_CONNECTION_OPTIONS = Symbol("REDIS_CONNECTION_OPTIONS");

@Global()
@Module({
  providers: [
    {
      provide: REDIS_CONNECTION_OPTIONS,
      useFactory: (configService: ConfigService) => ({
        url: configService.getOrThrow<string>("redis.url"),
      }),
      inject: [ConfigService],
    },
  ],
  exports: [REDIS_CONNECTION_OPTIONS],
})
export class RedisModule {}
