import { describe, expect, it } from "vitest";
import { formatDistance, formatDuration } from "./format.util";

describe("formatDuration", () => {
  it("formats sub-hour durations as minutes only", () => {
    expect(formatDuration(25 * 60)).toBe("25 min");
  });

  it("formats exact hours without a minutes suffix", () => {
    expect(formatDuration(2 * 3600)).toBe("2 hr");
  });

  it("formats hours and minutes together", () => {
    expect(formatDuration(2 * 3600 + 15 * 60)).toBe("2 hr 15 min");
  });

  it("rounds seconds to the nearest minute", () => {
    expect(formatDuration(89)).toBe("1 min");
  });
});

describe("formatDistance", () => {
  it("formats sub-kilometer distances in meters", () => {
    expect(formatDistance(850)).toBe("850 m");
  });

  it("formats distances at or above one kilometer with one decimal place", () => {
    expect(formatDistance(8_400)).toBe("8.4 km");
  });

  it("formats exactly one kilometer correctly", () => {
    expect(formatDistance(1_000)).toBe("1.0 km");
  });
});
