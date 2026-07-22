import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RouteOption } from "@smart-traffic/shared";
import { RouteCard } from "./route-card";

const sampleRoute: RouteOption = {
  type: "ECO",
  distanceMeters: 7_900,
  durationSeconds: 28 * 60,
  etaAt: new Date().toISOString(),
  ecoScore: 82,
  geometry: { type: "LineString", coordinates: [[0, 0]] },
};

describe("RouteCard", () => {
  it("renders the route type, distance, duration, and eco score", () => {
    render(
      <RouteCard route={sampleRoute} isRecommended={false} onStartNavigation={vi.fn()} />,
    );

    expect(screen.getByText("Eco Route")).toBeInTheDocument();
    expect(screen.getByText(/28 min/)).toBeInTheDocument();
    expect(screen.getByText(/7.9 km/)).toBeInTheDocument();
    expect(screen.getByText(/Eco Score: 82\/100/)).toBeInTheDocument();
  });

  it("shows a Recommended badge only when isRecommended is true", () => {
    const { rerender } = render(
      <RouteCard route={sampleRoute} isRecommended={false} onStartNavigation={vi.fn()} />,
    );
    expect(screen.queryByText("Recommended")).not.toBeInTheDocument();

    rerender(<RouteCard route={sampleRoute} isRecommended onStartNavigation={vi.fn()} />);
    expect(screen.getByText("Recommended")).toBeInTheDocument();
  });

  it("calls onStartNavigation with the route when the button is clicked", () => {
    const onStartNavigation = vi.fn();
    render(
      <RouteCard route={sampleRoute} isRecommended={false} onStartNavigation={onStartNavigation} />,
    );

    fireEvent.click(screen.getByText("Start Navigation"));
    expect(onStartNavigation).toHaveBeenCalledWith(sampleRoute);
  });
});
