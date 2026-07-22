import { useCallback, useState } from "react";

interface LocationState {
  coordinates: { lat: number; lng: number } | null;
  isLoading: boolean;
  error: string | null;
}

export function useCurrentLocation() {
  const [state, setState] = useState<LocationState>({
    coordinates: null,
    isLoading: false,
    error: null,
  });

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState({ coordinates: null, isLoading: false, error: "Geolocation is not supported" });
      return;
    }

    setState((previous) => ({ ...previous, isLoading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coordinates: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          isLoading: false,
          error: null,
        });
      },
      (error) => {
        setState({ coordinates: null, isLoading: false, error: error.message });
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  }, []);

  return { ...state, requestLocation };
}
