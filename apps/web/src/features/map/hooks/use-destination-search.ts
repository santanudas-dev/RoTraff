import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { geocodingApi } from "../api/geocoding.api";

export function useDestinationSearch(rawQuery: string) {
  const [debouncedQuery, setDebouncedQuery] = useState(rawQuery);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedQuery(rawQuery), 300);
    return () => clearTimeout(timeoutId);
  }, [rawQuery]);

  return useQuery({
    queryKey: ["geocoding", "search", debouncedQuery],
    queryFn: () => geocodingApi.search(debouncedQuery),
    enabled: debouncedQuery.trim().length >= 3,
    staleTime: 60_000,
  });
}
