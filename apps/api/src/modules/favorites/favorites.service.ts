import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import {
  CreateFavoritePlaceInput,
  FavoritePlace,
  UpdateFavoritePlaceInput,
} from "@smart-traffic/shared";
import { PrismaService } from "../../shared/database/prisma.service";
import { AddressesRepository } from "../addresses/addresses.repository";
import { FavoritePlaceRow, FavoritesRepository } from "./favorites.repository";

@Injectable()
export class FavoritesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly favoritesRepository: FavoritesRepository,
    private readonly addressesRepository: AddressesRepository,
  ) {}

  async list(userId: string): Promise<FavoritePlace[]> {
    const rows = await this.favoritesRepository.findManyByUser(userId);
    return rows.map((row) => this.toSharedShape(row));
  }

  async create(userId: string, input: CreateFavoritePlaceInput): Promise<FavoritePlace> {
    const existingCount = await this.prisma.favoritePlace.count({
      where: { userId, label: input.label },
    });

    if (input.label !== "OTHER" && existingCount > 0) {
      throw new ConflictException(`A ${input.label.toLowerCase()} favorite already exists`);
    }

    const address = await this.addressesRepository.create({
      formattedText: input.address.formattedText,
      landmark: input.address.landmark,
      pinCode: input.address.pinCode,
      city: input.address.city,
      state: input.address.state,
      lat: input.address.location.lat,
      lng: input.address.location.lng,
    });

    const created = await this.prisma.favoritePlace.create({
      data: {
        userId,
        addressId: address.id,
        label: input.label,
        customName: input.customName ?? null,
      },
    });

    const row = await this.favoritesRepository.findOneById(created.id);

    if (!row) {
      throw new NotFoundException("Favorite place could not be loaded after creation");
    }

    return this.toSharedShape(row);
  }

  async update(
    userId: string,
    favoriteId: string,
    input: UpdateFavoritePlaceInput,
  ): Promise<FavoritePlace> {
    await this.assertOwnership(userId, favoriteId);

    await this.prisma.favoritePlace.update({
      where: { id: favoriteId },
      data: { label: input.label, customName: input.customName },
    });

    const row = await this.favoritesRepository.findOneById(favoriteId);

    if (!row) {
      throw new NotFoundException("Favorite place not found after update");
    }

    return this.toSharedShape(row);
  }

  async remove(userId: string, favoriteId: string): Promise<void> {
    await this.assertOwnership(userId, favoriteId);
    await this.prisma.favoritePlace.delete({ where: { id: favoriteId } });
  }

  private async assertOwnership(userId: string, favoriteId: string): Promise<void> {
    const favorite = await this.prisma.favoritePlace.findUnique({ where: { id: favoriteId } });

    if (!favorite || favorite.userId !== userId) {
      throw new NotFoundException("Favorite place not found");
    }
  }

  private toSharedShape(row: FavoritePlaceRow): FavoritePlace {
    return {
      id: row.id,
      label: row.label as FavoritePlace["label"],
      customName: row.custom_name,
      address: {
        formattedText: row.formatted_text,
        landmark: row.landmark,
        pinCode: row.pin_code,
        city: row.city,
        state: row.state,
        location: { lat: row.latitude, lng: row.longitude },
      },
      createdAt: row.created_at.toISOString(),
    };
  }
}
