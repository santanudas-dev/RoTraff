import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../shared/database/prisma.service";

export interface FavoritePlaceRow {
  id: string;
  label: string;
  custom_name: string | null;
  created_at: Date;
  formatted_text: string;
  landmark: string | null;
  pin_code: string | null;
  city: string;
  state: string;
  longitude: number;
  latitude: number;
}

@Injectable()
export class FavoritesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findManyByUser(userId: string): Promise<FavoritePlaceRow[]> {
    return this.prisma.$queryRaw<FavoritePlaceRow[]>`
      SELECT
        fp.id,
        fp.label,
        fp.custom_name,
        fp.created_at,
        a.formatted_text,
        a.landmark,
        a.pin_code,
        a.city,
        a.state,
        ST_X(a.location::geometry) AS longitude,
        ST_Y(a.location::geometry) AS latitude
      FROM favorite_places fp
      JOIN addresses a ON a.id = fp.address_id
      WHERE fp.user_id = ${userId}
      ORDER BY fp.created_at ASC
    `;
  }

  async findOneById(favoriteId: string): Promise<FavoritePlaceRow | null> {
    const rows = await this.prisma.$queryRaw<FavoritePlaceRow[]>`
      SELECT
        fp.id,
        fp.label,
        fp.custom_name,
        fp.created_at,
        a.formatted_text,
        a.landmark,
        a.pin_code,
        a.city,
        a.state,
        ST_X(a.location::geometry) AS longitude,
        ST_Y(a.location::geometry) AS latitude
      FROM favorite_places fp
      JOIN addresses a ON a.id = fp.address_id
      WHERE fp.id = ${favoriteId}
      LIMIT 1
    `;

    return rows[0] ?? null;
  }
}
