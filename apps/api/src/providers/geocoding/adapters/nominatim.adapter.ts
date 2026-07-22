import { Injectable, ServiceUnavailableException } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";
import {
  AddressSuggestion,
  GeocodingProvider,
  GeoPoint,
} from "../geocoding-provider.interface";

interface NominatimResult {
  display_name: string;
  lat: string;
  lon: string;
  address?: {
    postcode?: string;
    city?: string;
    town?: string;
    state?: string;
    suburb?: string;
    neighbourhood?: string;
  };
}

@Injectable()
export class NominatimGeocodingAdapter implements GeocodingProvider {
  private readonly baseUrl = "https://nominatim.openstreetmap.org";

  constructor(private readonly httpService: HttpService) {}

  async search(query: string, cityHint?: string): Promise<AddressSuggestion[]> {
    const fullQuery = cityHint ? `${query}, ${cityHint}` : query;

    const results = await this.performRequest<NominatimResult[]>("/search", {
      q: fullQuery,
      format: "jsonv2",
      addressdetails: "1",
      countrycodes: "in",
      limit: "8",
    });

    return results.map((result) => this.toAddressSuggestion(result));
  }

  async reverseGeocode(point: GeoPoint): Promise<AddressSuggestion> {
    const result = await this.performRequest<NominatimResult>("/reverse", {
      lat: String(point.latitude),
      lon: String(point.longitude),
      format: "jsonv2",
      addressdetails: "1",
    });

    return this.toAddressSuggestion(result);
  }

  async searchByPinCode(pinCode: string): Promise<AddressSuggestion[]> {
    const results = await this.performRequest<NominatimResult[]>("/search", {
      postalcode: pinCode,
      format: "jsonv2",
      addressdetails: "1",
      countrycodes: "in",
      limit: "10",
    });

    return results.map((result) => this.toAddressSuggestion(result));
  }

  private async performRequest<T>(
    path: string,
    params: Record<string, string>,
  ): Promise<T> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<T>(`${this.baseUrl}${path}`, {
          params,
          headers: { "User-Agent": "smart-traffic-platform/1.0 (contact@example.in)" },
        }),
      );

      return response.data;
    } catch {
      throw new ServiceUnavailableException("Geocoding service is temporarily unavailable");
    }
  }

  private toAddressSuggestion(result: NominatimResult): AddressSuggestion {
    return {
      formattedText: result.display_name,
      landmark: result.address?.neighbourhood ?? result.address?.suburb ?? null,
      pinCode: result.address?.postcode ?? null,
      city: result.address?.city ?? result.address?.town ?? "",
      state: result.address?.state ?? "",
      location: {
        latitude: Number.parseFloat(result.lat),
        longitude: Number.parseFloat(result.lon),
      },
    };
  }
}
