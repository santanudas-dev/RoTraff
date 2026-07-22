import { create } from "zustand";
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM } from "../constants/map.constants";

interface LatLng {
  lat: number;
  lng: number;
}

interface MapViewState {
  center: LatLng;
  zoom: number;
  currentLocation: LatLng | null;
  selectedDestination: LatLng | null;
  setView: (center: LatLng, zoom: number) => void;
  setCurrentLocation: (location: LatLng) => void;
  setSelectedDestination: (location: LatLng | null) => void;
}

export const useMapViewStore = create<MapViewState>((set) => ({
  center: MAP_DEFAULT_CENTER,
  zoom: MAP_DEFAULT_ZOOM,
  currentLocation: null,
  selectedDestination: null,

  setView: (center, zoom) => set({ center, zoom }),
  setCurrentLocation: (location) => set({ currentLocation: location }),
  setSelectedDestination: (location) => set({ selectedDestination: location }),
}));
