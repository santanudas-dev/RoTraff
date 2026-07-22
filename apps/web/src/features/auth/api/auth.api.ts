import {
  AuthResponse,
  EmailLoginInput,
  EmailRegistrationInput,
  PhoneOtpRequestInput,
  PhoneOtpVerifyInput,
} from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const authApi = {
  async registerWithEmail(input: EmailRegistrationInput): Promise<AuthResponse> {
    const response = await httpClient.post<AuthResponse>("/auth/register/email", input);
    return response.data;
  },

  async loginWithEmail(input: EmailLoginInput): Promise<AuthResponse> {
    const response = await httpClient.post<AuthResponse>("/auth/login/email", input);
    return response.data;
  },

  async requestPhoneOtp(
    input: PhoneOtpRequestInput,
  ): Promise<{ otpSentAt: string; expiresInSeconds: number }> {
    const response = await httpClient.post("/auth/phone/request-otp", input);
    return response.data;
  },

  async verifyPhoneOtp(input: PhoneOtpVerifyInput): Promise<AuthResponse> {
    const response = await httpClient.post<AuthResponse>("/auth/phone/verify-otp", input);
    return response.data;
  },

  googleRedirectUrl(): string {
    return `${import.meta.env.VITE_API_BASE_URL}/auth/google/redirect`;
  },

  async fetchCurrentUser(): Promise<AuthResponse["user"]> {
    const response = await httpClient.get<AuthResponse["user"]>("/auth/me");
    return response.data;
  },
};
