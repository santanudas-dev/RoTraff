import { create } from "zustand";
import { RouteOption } from "@smart-traffic/shared";

interface NavigationState {
  activeRoute: RouteOption | null;
  currentStepIndex: number;
  startNavigation: (route: RouteOption) => void;
  advanceStep: () => void;
  endNavigation: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeRoute: null,
  currentStepIndex: 0,

  startNavigation: (route) => set({ activeRoute: route, currentStepIndex: 0 }),
  advanceStep: () => set((state) => ({ currentStepIndex: state.currentStepIndex + 1 })),
  endNavigation: () => set({ activeRoute: null, currentStepIndex: 0 }),
}));
