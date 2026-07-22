import { Inject, Injectable } from "@nestjs/common";
import { AddressSuggestion as SharedAddressSuggestion } from "@smart-traffic/shared";
import {
  GEOCODING_PROVIDER,
  GeocodingProvider,
} from "../../providers/geocoding/geocoding-provider.interface";

@Injectable()
export class GeocodingService {
  constructor(
    @Inject(GEOCODING_PROVIDER) private readonly geocodingProvider: GeocodingProvider,
  ) {}

  async search(query: string, cityHint?: string): Promise<SharedAddressSuggestion[]> {
    const results = await this.geocodingProvider.search(query, cityHint);
    return results.map((result) => this.toSharedShape(result));
  }

  async reverseGeocode(lat: number, lng: number): Promise<SharedAddressSuggestion> {
    const result = await this.geocodingProvider.reverseGeocode({
      latitude: lat,
      longitude: lng,
    });
    return this.toSharedShape(result);
  }

  async searchByPinCode(pinCode: string): Promise<SharedAddressSuggestion[]> {
    const results = await this.geocodingProvider.searchByPinCode(pinCode);
    return results.map((result) => this.toSharedShape(result));
  }

  private toSharedShape(result: {
    formattedText: string;
    landmark: string | null;
    pinCode: string | null;
    city: string;
    state: string;
    location: { latitude: number; longitude: number };
  }): SharedAddressSuggestion {
    return {
      formattedText: result.formattedText,
      landmark: result.landmark,
      pinCode: result.pinCode,
      city: result.city,
      state: result.state,
      location: { lat: result.location.latitude, lng: result.location.longitude },
    };
  }
}
