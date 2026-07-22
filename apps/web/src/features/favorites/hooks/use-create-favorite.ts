import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateFavoritePlaceInput } from "@smart-traffic/shared";
import { favoritesApi } from "../api/favorites.api";
import { FAVORITES_QUERY_KEY } from "./use-favorites";

export function useCreateFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateFavoritePlaceInput) => favoritesApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FAVORITES_QUERY_KEY });
    },
  });
}
