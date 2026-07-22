import { create } from "zustand";

export interface TrafficSegment {
  segmentId: string;
  roadName: string;
  severity: "LOW" | "MODERATE" | "HEAVY" | "SEVERE";
  averageSpeedKph: number | null;
  path: [number, number][];
}

interface TrafficStoreState {
  segmentsById: Record<string, TrafficSegment>;
  upsertSegment: (segment: TrafficSegment) => void;
}

export const useTrafficStore = create<TrafficStoreState>((set) => ({
  segmentsById: {},

  upsertSegment: (segment) =>
    set((state) => ({
      segmentsById: { ...state.segmentsById, [segment.segmentId]: segment },
    })),
}));
