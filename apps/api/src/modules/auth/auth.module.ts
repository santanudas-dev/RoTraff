import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AUTH_PROVIDER } from "../../providers/auth/auth-provider.interface";
import { SupabaseAuthAdapter } from "../../providers/auth/adapters/supabase-auth.adapter";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { GoogleStrategy } from "./strategies/google.strategy";
import { JwtStrategy } from "./strategies/jwt.strategy";
import { RolesGuard } from "./guards/roles.guard";

@Module({
  imports: [PassportModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    GoogleStrategy,
    RolesGuard,
    { provide: AUTH_PROVIDER, useClass: SupabaseAuthAdapter },
  ],
  exports: [AuthService],
})
export class AuthModule {}
