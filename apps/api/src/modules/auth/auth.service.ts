import { Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { AuthResponse } from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";
import {
  AUTH_PROVIDER,
  AuthProvider,
  GoogleProfileInput,
  IdentityRecord,
} from "../../providers/auth/auth-provider.interface";
import {
  LoginEmailDto,
  RefreshTokenDto,
  RegisterEmailDto,
  RequestOtpDto,
  VerifyOtpDto,
} from "./dto/auth.dto";

interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    @Inject(AUTH_PROVIDER) private readonly authProvider: AuthProvider,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async registerWithEmail(dto: RegisterEmailDto): Promise<AuthResponse> {
    const identity = await this.authProvider.registerWithEmail(dto);
    const user = await this.findOrCreateLocalUser(identity, "EMAIL");
    return this.buildAuthResponse(user);
  }

  async loginWithEmail(dto: LoginEmailDto): Promise<AuthResponse> {
    const identity = await this.authProvider.verifyEmailCredentials(dto);
    const user = await this.findOrCreateLocalUser(identity, "EMAIL");
    return this.buildAuthResponse(user);
  }

  async completeGoogleSignIn(profile: GoogleProfileInput): Promise<AuthResponse> {
    const identity = await this.authProvider.upsertFromGoogleProfile(profile);
    const user = await this.findOrCreateLocalUser(identity, "GOOGLE");
    return this.buildAuthResponse(user);
  }

  async requestPhoneOtp(dto: RequestOtpDto): Promise<{ otpSentAt: string; expiresInSeconds: number }> {
    const result = await this.authProvider.requestPhoneOtp(dto.phoneNumber);
    return {
      otpSentAt: result.otpSentAt.toISOString(),
      expiresInSeconds: result.expiresInSeconds,
    };
  }

  async verifyPhoneOtp(dto: VerifyOtpDto): Promise<AuthResponse> {
    const identity = await this.authProvider.verifyPhoneOtp(dto.phoneNumber, dto.otp);
    const user = await this.findOrCreateLocalUser(identity, "PHONE");
    return this.buildAuthResponse(user);
  }

  async refreshTokens(dto: RefreshTokenDto): Promise<TokenPair> {
    try {
      const payload = this.jwtService.verify<{ sub: string }>(dto.refreshToken, {
        secret: this.configService.getOrThrow<string>("jwt.refreshSecret"),
      });

      const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });

      if (!user || user.deletedAt) {
        throw new UnauthorizedException("Account no longer exists");
      }

      return this.issueTokens(user.id, user.role);
    } catch {
      throw new UnauthorizedException("Invalid or expired refresh token");
    }
  }

  private async findOrCreateLocalUser(
    identity: IdentityRecord,
    provider: "EMAIL" | "GOOGLE" | "PHONE",
  ) {
    const existing = identity.email
      ? await this.prisma.user.findUnique({ where: { email: identity.email } })
      : await this.prisma.user.findUnique({
          where: { phoneNumber: identity.phoneNumber ?? undefined },
        });

    if (existing) {
      return existing;
    }

    return this.prisma.user.create({
      data: {
        email: identity.email,
        phoneNumber: identity.phoneNumber,
        fullName: identity.fullName,
        avatarUrl: identity.avatarUrl,
        authProvider: provider,
        isEmailVerified: provider === "GOOGLE",
        isPhoneVerified: provider === "PHONE",
      },
    });
  }

  private async buildAuthResponse(user: {
    id: string;
    email: string | null;
    phoneNumber: string | null;
    fullName: string;
    avatarUrl: string | null;
    role: string;
    authProvider: string;
    isPhoneVerified: boolean;
    isEmailVerified: boolean;
    preferredLanguage: string;
    createdAt: Date;
  }): Promise<AuthResponse> {
    const tokens = await this.issueTokens(user.id, user.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        phoneNumber: user.phoneNumber,
        fullName: user.fullName,
        avatarUrl: user.avatarUrl,
        role: user.role as AuthResponse["user"]["role"],
        authProvider: user.authProvider as AuthResponse["user"]["authProvider"],
        isPhoneVerified: user.isPhoneVerified,
        isEmailVerified: user.isEmailVerified,
        preferredLanguage: user.preferredLanguage,
        createdAt: user.createdAt.toISOString(),
      },
      ...tokens,
    };
  }

  private async issueTokens(userId: string, role: string): Promise<TokenPair> {
    const payload = { sub: userId, role };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>("jwt.accessSecret"),
      expiresIn: this.configService.get<string>("jwt.accessExpiresIn") ?? "15m",
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.getOrThrow<string>("jwt.refreshSecret"),
      expiresIn: this.configService.get<string>("jwt.refreshExpiresIn") ?? "30d",
    });

    return { accessToken, refreshToken };
  }
}
