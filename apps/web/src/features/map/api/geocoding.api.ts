import { AddressSuggestion } from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const geocodingApi = {
  async search(query: string, city?: string): Promise<AddressSuggestion[]> {
    const response = await httpClient.get<AddressSuggestion[]>("/geocoding/search", {
      params: { query, city },
    });
    return response.data;
  },

  async reverseGeocode(lat: number, lng: number): Promise<AddressSuggestion> {
    const response = await httpClient.get<AddressSuggestion>("/geocoding/reverse", {
      params: { lat, lng },
    });
    return response.data;
  },
};
