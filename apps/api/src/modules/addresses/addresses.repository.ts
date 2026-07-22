import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../shared/database/prisma.service";

export interface CreateAddressParams {
  formattedText: string;
  landmark: string | null;
  pinCode: string | null;
  city: string;
  state: string;
  lat: number;
  lng: number;
}

@Injectable()
export class AddressesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(params: CreateAddressParams): Promise<{ id: string }> {
    const [created] = await this.prisma.$queryRaw<{ id: string }[]>`
      INSERT INTO addresses (
        id, formatted_text, landmark, pin_code, city, state, location, created_at
      )
      VALUES (
        gen_random_uuid(), ${params.formattedText}, ${params.landmark}, ${params.pinCode},
        ${params.city}, ${params.state},
        ST_SetSRID(ST_MakePoint(${params.lng}, ${params.lat}), 4326)::geography,
        now()
      )
      RETURNING id
    `;

    return created;
  }
}
