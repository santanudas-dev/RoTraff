import { describe, expect, it } from "vitest";
import { resolveBadgeTier } from "../badge-tiers.constants";

describe("resolveBadgeTier", () => {
  it("returns the Newcomer tier for a brand new user", () => {
    expect(resolveBadgeTier(0).name).toBe("Newcomer");
  });

  it("returns Contributor at the exact threshold boundary", () => {
    expect(resolveBadgeTier(25).name).toBe("Contributor");
  });

  it("does not promote a user one point below a threshold", () => {
    expect(resolveBadgeTier(24).name).toBe("Newcomer");
  });

  it("returns the highest tier for very high trust scores", () => {
    expect(resolveBadgeTier(10_000).name).toBe("Road Guardian");
  });
});
