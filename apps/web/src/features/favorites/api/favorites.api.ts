import {
  CreateFavoritePlaceInput,
  FavoritePlace,
  UpdateFavoritePlaceInput,
} from "@smart-traffic/shared";
import { httpClient } from "../../../shared/lib/http-client";

export const favoritesApi = {
  async list(): Promise<FavoritePlace[]> {
    const response = await httpClient.get<FavoritePlace[]>("/favorites");
    return response.data;
  },

  async create(input: CreateFavoritePlaceInput): Promise<FavoritePlace> {
    const response = await httpClient.post<FavoritePlace>("/favorites", input);
    return response.data;
  },

  async update(id: string, input: UpdateFavoritePlaceInput): Promise<FavoritePlace> {
    const response = await httpClient.patch<FavoritePlace>(`/favorites/${id}`, input);
    return response.data;
  },

  async remove(id: string): Promise<void> {
    await httpClient.delete(`/favorites/${id}`);
  },
};
