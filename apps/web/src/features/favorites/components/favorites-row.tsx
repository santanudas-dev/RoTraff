import { AddressSuggestion, FavoritePlace, PlaceLabel } from "@smart-traffic/shared";
import { useFavorites } from "../hooks/use-favorites";
import { useCreateFavorite } from "../hooks/use-create-favorite";

const LABEL_ICON: Record<PlaceLabel, string> = {
  HOME: "🏠",
  OFFICE: "🏢",
  COLLEGE: "🎓",
  OTHER: "📍",
};

interface FavoritesRowProps {
  onSelectFavorite: (favorite: FavoritePlace) => void;
  pendingAddress: AddressSuggestion | null;
}

export function FavoritesRow({ onSelectFavorite, pendingAddress }: FavoritesRowProps) {
  const { data: favorites, isLoading } = useFavorites();
  const createFavorite = useCreateFavorite();

  const hasHome = favorites?.some((favorite) => favorite.label === "HOME");
  const hasOffice = favorites?.some((favorite) => favorite.label === "OFFICE");

  const handleQuickAdd = (label: PlaceLabel) => {
    if (!pendingAddress) {
      return;
    }

    createFavorite.mutate({ address: pendingAddress, label });
  };

  if (isLoading) {
    return (
      <div className="flex gap-2">
        {[0, 1, 2].map((skeletonIndex) => (
          <div key={skeletonIndex} className="h-9 w-24 animate-pulse rounded-full bg-surface-sunken" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {favorites?.map((favorite) => (
        <button
          key={favorite.id}
          type="button"
          onClick={() => onSelectFavorite(favorite)}
          className="flex items-center gap-1.5 rounded-full border border-border-default bg-surface-raised px-3 py-1.5 text-sm text-text-primary transition hover:bg-surface-sunken"
        >
          <span>{LABEL_ICON[favorite.label]}</span>
          <span>{favorite.customName ?? favorite.label}</span>
        </button>
      ))}

      {!hasHome && pendingAddress ? (
        <button
          type="button"
          onClick={() => handleQuickAdd("HOME")}
          className="flex items-center gap-1.5 rounded-full border border-dashed border-border-default px-3 py-1.5 text-sm text-text-secondary transition hover:bg-surface-sunken"
        >
          <span>🏠</span> Set as Home
        </button>
      ) : null}

      {!hasOffice && pendingAddress ? (
        <button
          type="button"
          onClick={() => handleQuickAdd("OFFICE")}
          className="flex items-center gap-1.5 rounded-full border border-dashed border-border-default px-3 py-1.5 text-sm text-text-secondary transition hover:bg-surface-sunken"
        >
          <span>🏢</span> Set as Office
        </button>
      ) : null}
    </div>
  );
}
