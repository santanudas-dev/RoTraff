import { Injectable } from "@nestjs/common";
import { UpdateProfileInput, UserProfile } from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string): Promise<UserProfile> {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    return this.toProfile(user);
  }

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<UserProfile> {
    const user = await this.prisma.user.update({ where: { id: userId }, data: input });
    return this.toProfile(user);
  }

  async softDeleteAccount(userId: string): Promise<void> {
    await this.prisma.user.update({ where: { id: userId }, data: { deletedAt: new Date() } });
  }

  private toProfile(user: {
    id: string;
    fullName: string;
    email: string | null;
    phoneNumber: string | null;
    avatarUrl: string | null;
    preferredLanguage: string;
    trustScore: number;
    role: string;
  }): UserProfile {
    return {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      avatarUrl: user.avatarUrl,
      preferredLanguage: user.preferredLanguage,
      trustScore: user.trustScore,
      role: user.role,
    };
  }
}
