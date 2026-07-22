import { Layer, Source } from "react-map-gl/maplibre";
import { RouteOption } from "@smart-traffic/shared";

interface RouteLineProps {
  route: RouteOption;
}

export function RouteLine({ route }: RouteLineProps) {
  const geoJsonData = {
    type: "Feature" as const,
    properties: {},
    geometry: route.geometry,
  };

  return (
    <Source id="active-route" type="geojson" data={geoJsonData}>
      <Layer
        id="active-route-line"
        type="line"
        paint={{ "line-width": 6, "line-color": "hsl(var(--color-brand))" }}
      />
    </Source>
  );
}
