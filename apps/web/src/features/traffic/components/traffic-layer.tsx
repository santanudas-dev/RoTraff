import { Layer, Source } from "react-map-gl/maplibre";
import { useTrafficStore } from "../store/traffic.store";
import { TRAFFIC_SEVERITY_COLOR } from "../../map/constants/map.constants";

export function TrafficLayer() {
  const segmentsById = useTrafficStore((state) => state.segmentsById);
  const segments = Object.values(segmentsById);

  const geoJsonData = {
    type: "FeatureCollection" as const,
    features: segments.map((segment) => ({
      type: "Feature" as const,
      properties: { severity: segment.severity, roadName: segment.roadName },
      geometry: { type: "LineString" as const, coordinates: segment.path },
    })),
  };

  return (
    <Source id="traffic-segments" type="geojson" data={geoJsonData}>
      <Layer
        id="traffic-segments-line"
        type="line"
        paint={{
          "line-width": 4,
          "line-color": [
            "match",
            ["get", "severity"],
            "LOW",
            TRAFFIC_SEVERITY_COLOR.LOW,
            "MODERATE",
            TRAFFIC_SEVERITY_COLOR.MODERATE,
            "HEAVY",
            TRAFFIC_SEVERITY_COLOR.HEAVY,
            "SEVERE",
            TRAFFIC_SEVERITY_COLOR.SEVERE,
            TRAFFIC_SEVERITY_COLOR.LOW,
          ],
        }}
      />
    </Source>
  );
}
