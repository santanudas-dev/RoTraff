import { describe, expect, it } from "vitest";
import {
  AVERAGE_CO2_GRAMS_PER_KM,
  AVERAGE_FUEL_CONSUMPTION_ML_PER_KM,
} from "./analytics.constants";

function estimateEcoSavings(baselineDistanceMeters: number, actualDistanceMeters: number) {
  const distanceDeltaKm = (baselineDistanceMeters - actualDistanceMeters) / 1000;

  return {
    fuelSavedMl: Math.round(distanceDeltaKm * AVERAGE_FUEL_CONSUMPTION_ML_PER_KM),
    co2SavedGrams: Math.round(distanceDeltaKm * AVERAGE_CO2_GRAMS_PER_KM),
  };
}

describe("eco route savings estimation", () => {
  it("returns zero savings when the eco route is identical in distance to the baseline", () => {
    const result = estimateEcoSavings(10_000, 10_000);
    expect(result.fuelSavedMl).toBe(0);
    expect(result.co2SavedGrams).toBe(0);
  });

  it("returns positive savings when the eco route is shorter than the baseline", () => {
    const result = estimateEcoSavings(10_000, 9_000);
    expect(result.fuelSavedMl).toBeGreaterThan(0);
    expect(result.co2SavedGrams).toBeGreaterThan(0);
  });

  it("returns negative savings when the eco route is longer than the baseline", () => {
    const result = estimateEcoSavings(9_000, 10_000);
    expect(result.fuelSavedMl).toBeLessThan(0);
  });

  it("scales linearly with distance delta", () => {
    const oneKmSaved = estimateEcoSavings(10_000, 9_000);
    const twoKmSaved = estimateEcoSavings(10_000, 8_000);
    expect(twoKmSaved.fuelSavedMl).toBe(oneKmSaved.fuelSavedMl * 2);
  });
});
