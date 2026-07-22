import {
  EmailLoginInput,
  EmailRegistrationInput,
  PhoneOtpRequestInput,
  PhoneOtpVerifyInput,
  RefreshTokenInput,
} from "@smart-traffic/shared";

export type RegisterEmailDto = EmailRegistrationInput;
export type LoginEmailDto = EmailLoginInput;
export type RequestOtpDto = PhoneOtpRequestInput;
export type VerifyOtpDto = PhoneOtpVerifyInput;
export type RefreshTokenDto = RefreshTokenInput;
