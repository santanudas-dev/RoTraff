import { useQuery } from "@tanstack/react-query";
import { favoritesApi } from "../api/favorites.api";

export const FAVORITES_QUERY_KEY = ["favorites"] as const;

export function useFavorites() {
  return useQuery({
    queryKey: FAVORITES_QUERY_KEY,
    queryFn: () => favoritesApi.list(),
  });
}
