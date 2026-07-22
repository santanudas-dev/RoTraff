import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards } from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import {
  emailLoginSchema,
  emailRegistrationSchema,
  phoneOtpRequestSchema,
  phoneOtpVerifySchema,
  refreshTokenSchema,
} from "@smart-traffic/shared";
import { ZodValidationPipe } from "../../shared/pipes/zod-validation.pipe";
import { AuthService } from "./auth.service";
import { CurrentUser } from "./decorators/current-user.decorator";
import {
  LoginEmailDto,
  RefreshTokenDto,
  RegisterEmailDto,
  RequestOtpDto,
  VerifyOtpDto,
} from "./dto/auth.dto";
import { GoogleAuthGuard } from "./guards/google-auth.guard";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";
import { AuthenticatedUser } from "./strategies/jwt.strategy";

interface GoogleAuthenticatedRequest extends Request {
  user: { googleId: string; email: string; fullName: string; avatarUrl: string | null };
}

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register/email")
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  async registerWithEmail(
    @Body(new ZodValidationPipe(emailRegistrationSchema)) dto: RegisterEmailDto,
  ) {
    return this.authService.registerWithEmail(dto);
  }

  @Post("login/email")
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  async loginWithEmail(@Body(new ZodValidationPipe(emailLoginSchema)) dto: LoginEmailDto) {
    return this.authService.loginWithEmail(dto);
  }

  @Get("google/redirect")
  @UseGuards(GoogleAuthGuard)
  googleRedirect(): void {}

  @Get("google/callback")
  @UseGuards(GoogleAuthGuard)
  async googleCallback(@Req() request: GoogleAuthenticatedRequest) {
    return this.authService.completeGoogleSignIn({
      googleId: request.user.googleId,
      email: request.user.email,
      fullName: request.user.fullName,
      avatarUrl: request.user.avatarUrl,
    });
  }

  @Post("phone/request-otp")
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  async requestPhoneOtp(
    @Body(new ZodValidationPipe(phoneOtpRequestSchema)) dto: RequestOtpDto,
  ) {
    return this.authService.requestPhoneOtp(dto);
  }

  @Post("phone/verify-otp")
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  async verifyPhoneOtp(@Body(new ZodValidationPipe(phoneOtpVerifySchema)) dto: VerifyOtpDto) {
    return this.authService.verifyPhoneOtp(dto);
  }

  @Post("refresh")
  @HttpCode(HttpStatus.OK)
  async refresh(@Body(new ZodValidationPipe(refreshTokenSchema)) dto: RefreshTokenDto) {
    return this.authService.refreshTokens(dto);
  }

  @Post("logout")
  @HttpCode(HttpStatus.NO_CONTENT)
  @UseGuards(JwtAuthGuard)
  logout(): void {}

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@CurrentUser() user: AuthenticatedUser): AuthenticatedUser {
    return user;
  }
}
