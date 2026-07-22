import { useState } from "react";
import { AddressSuggestion } from "@smart-traffic/shared";
import { useDestinationSearch } from "../hooks/use-destination-search";
import { useMapViewStore } from "../store/map-view.store";
import { MAP_CITY_ZOOM } from "../constants/map.constants";

interface DestinationSearchBarProps {
  onDestinationSelected?: (suggestion: AddressSuggestion) => void;
}

export function DestinationSearchBar({ onDestinationSelected }: DestinationSearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const { data: suggestions, isFetching } = useDestinationSearch(query);
  const setSelectedDestination = useMapViewStore((state) => state.setSelectedDestination);
  const setView = useMapViewStore((state) => state.setView);

  const handleSelect = (suggestion: AddressSuggestion) => {
    setSelectedDestination(suggestion.location);
    setView(suggestion.location, MAP_CITY_ZOOM);
    setQuery(suggestion.formattedText);
    setIsFocused(false);
    onDestinationSelected?.(suggestion);
  };

  const showDropdown = isFocused && query.trim().length >= 3;

  return (
    <div className="relative w-full max-w-md">
      <div className="flex items-center gap-2 rounded-full border border-border-subtle bg-surface-glass px-4 py-2.5 shadow-glass backdrop-blur-[var(--blur-glass)]">
        <SearchIcon />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 150)}
          placeholder="Search destination"
          className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
        />
      </div>

      {showDropdown ? (
        <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-lg border border-border-subtle bg-surface-raised shadow-lg">
          {isFetching ? (
            <div className="px-4 py-3 text-sm text-text-secondary">Searching...</div>
          ) : suggestions && suggestions.length > 0 ? (
            suggestions.map((suggestion) => (
              <button
                key={`${suggestion.location.lat}-${suggestion.location.lng}`}
                type="button"
                onMouseDown={() => handleSelect(suggestion)}
                className="flex w-full flex-col items-start gap-0.5 px-4 py-2.5 text-left transition hover:bg-surface-sunken"
              >
                <span className="text-sm text-text-primary">{suggestion.formattedText}</span>
                {suggestion.landmark ? (
                  <span className="text-xs text-text-tertiary">Near {suggestion.landmark}</span>
                ) : null}
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-sm text-text-secondary">No results found</div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 shrink-0 text-text-tertiary"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
