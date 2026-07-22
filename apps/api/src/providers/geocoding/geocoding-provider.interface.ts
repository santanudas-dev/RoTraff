export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface AddressSuggestion {
  formattedText: string;
  landmark: string | null;
  pinCode: string | null;
  city: string;
  state: string;
  location: GeoPoint;
}

export const GEOCODING_PROVIDER = Symbol("GEOCODING_PROVIDER");

export interface GeocodingProvider {
  search(query: string, cityHint?: string): Promise<AddressSuggestion[]>;
  reverseGeocode(point: GeoPoint): Promise<AddressSuggestion>;
  searchByPinCode(pinCode: string): Promise<AddressSuggestion[]>;
}
