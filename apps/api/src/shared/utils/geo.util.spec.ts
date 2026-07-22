import { describe, expect, it } from "vitest";
import { haversineDistanceMeters } from "./geo.util";

describe("haversineDistanceMeters", () => {
  it("returns zero for identical points", () => {
    const point = { latitude: 19.076, longitude: 72.8777 };
    expect(haversineDistanceMeters(point, point)).toBe(0);
  });

  it("computes the known distance between Mumbai and Pune within 2km tolerance", () => {
    const mumbai = { latitude: 19.076, longitude: 72.8777 };
    const pune = { latitude: 18.5204, longitude: 73.8567 };

    const distanceMeters = haversineDistanceMeters(mumbai, pune);
    const expectedApproxMeters = 119_000;

    expect(Math.abs(distanceMeters - expectedApproxMeters)).toBeLessThan(2_000);
  });

  it("is symmetric regardless of argument order", () => {
    const pointA = { latitude: 28.7041, longitude: 77.1025 };
    const pointB = { latitude: 12.9716, longitude: 77.5946 };

    expect(haversineDistanceMeters(pointA, pointB)).toBe(
      haversineDistanceMeters(pointB, pointA),
    );
  });
});
