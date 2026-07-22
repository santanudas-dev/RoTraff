export interface EmailCredentialsInput {
  email: string;
  password: string;
}

export interface EmailRegistrationInput extends EmailCredentialsInput {
  fullName: string;
}

export interface GoogleProfileInput {
  googleId: string;
  email: string;
  fullName: string;
  avatarUrl: string | null;
}

export interface PhoneOtpRequestResult {
  otpSentAt: Date;
  expiresInSeconds: number;
}

export interface IdentityRecord {
  externalId: string;
  email: string | null;
  phoneNumber: string | null;
  fullName: string;
  avatarUrl: string | null;
}

export const AUTH_PROVIDER = Symbol("AUTH_PROVIDER");

export interface AuthProvider {
  registerWithEmail(input: EmailRegistrationInput): Promise<IdentityRecord>;
  verifyEmailCredentials(input: EmailCredentialsInput): Promise<IdentityRecord>;
  upsertFromGoogleProfile(input: GoogleProfileInput): Promise<IdentityRecord>;
  requestPhoneOtp(phoneNumber: string): Promise<PhoneOtpRequestResult>;
  verifyPhoneOtp(phoneNumber: string, otp: string): Promise<IdentityRecord>;
}
