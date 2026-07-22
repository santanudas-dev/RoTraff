import { BadRequestException, ConflictException, Injectable, NotImplementedException, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  AuthProvider,
  EmailCredentialsInput,
  EmailRegistrationInput,
  GoogleProfileInput,
  IdentityRecord,
  PhoneOtpRequestResult,
} from "../auth-provider.interface";

@Injectable()
export class SupabaseAuthAdapter implements AuthProvider {
  private readonly client: SupabaseClient;

  constructor(private readonly configService: ConfigService) {
    const supabaseUrl = this.configService.getOrThrow<string>("supabase.url");
    const supabaseServiceKey = this.configService.getOrThrow<string>(
      "supabase.serviceRoleKey",
    );

    this.client = createClient(supabaseUrl, supabaseServiceKey);
  }

  async registerWithEmail(input: EmailRegistrationInput): Promise<IdentityRecord> {
    const { data, error } = await this.client.auth.admin.createUser({
      email: input.email,
      password: input.password,
      email_confirm: false,
      user_metadata: { fullName: input.fullName },
    });

    if (error || !data.user) {
      const message = error?.message ?? "Registration failed";
      const normalizedMessage = message.toLowerCase();

      if (normalizedMessage.includes("already exists") || normalizedMessage.includes("duplicate")) {
        throw new ConflictException("Email already in use. Please use a different email.");
      }

      throw new BadRequestException(message);
    }

    return this.toIdentityRecord(data.user.id, input.email, null, input.fullName, null);
  }

  async verifyEmailCredentials(input: EmailCredentialsInput): Promise<IdentityRecord> {
    const { data, error } = await this.client.auth.signInWithPassword({
      email: input.email,
      password: input.password,
    });

    if (error || !data.user) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const fullName = (data.user.user_metadata?.fullName as string) ?? "";
    const avatarUrl = (data.user.user_metadata?.avatarUrl as string) ?? null;

    return this.toIdentityRecord(
      data.user.id,
      data.user.email ?? null,
      data.user.phone ?? null,
      fullName,
      avatarUrl,
    );
  }

  async upsertFromGoogleProfile(input: GoogleProfileInput): Promise<IdentityRecord> {
    const { data: existing } = await this.client.auth.admin.listUsers();
    const matchedUser = existing.users.find((user) => user.email === input.email);

    if (matchedUser) {
      return this.toIdentityRecord(
        matchedUser.id,
        matchedUser.email ?? null,
        matchedUser.phone ?? null,
        input.fullName,
        input.avatarUrl,
      );
    }

    const { data, error } = await this.client.auth.admin.createUser({
      email: input.email,
      email_confirm: true,
      user_metadata: { fullName: input.fullName, avatarUrl: input.avatarUrl },
    });

    if (error || !data.user) {
      throw new UnauthorizedException(error?.message ?? "Google sign-in failed");
    }

    return this.toIdentityRecord(data.user.id, input.email, null, input.fullName, input.avatarUrl);
  }

  async requestPhoneOtp(_phoneNumber: string): Promise<PhoneOtpRequestResult> {
    throw new NotImplementedException(
      "Phone OTP requires an SMS provider (e.g. MSG91) to be configured before this adapter can send codes",
    );
  }

  async verifyPhoneOtp(_phoneNumber: string, _otp: string): Promise<IdentityRecord> {
    throw new NotImplementedException(
      "Phone OTP verification is not yet wired to an SMS provider",
    );
  }

  private toIdentityRecord(
    externalId: string,
    email: string | null,
    phoneNumber: string | null,
    fullName: string,
    avatarUrl: string | null,
  ): IdentityRecord {
    return { externalId, email, phoneNumber, fullName, avatarUrl };
  }
}
