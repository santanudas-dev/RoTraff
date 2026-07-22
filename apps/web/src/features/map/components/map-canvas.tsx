import { ReactNode, useRef } from "react";
import Map, { GeolocateControl, Marker, NavigationControl, MapRef } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { MAP_DEFAULT_ZOOM, MAP_STYLE_URL } from "../constants/map.constants";
import { useMapViewStore } from "../store/map-view.store";

interface MapCanvasProps {
  children?: ReactNode;
}

export function MapCanvas({ children }: MapCanvasProps) {
  const mapRef = useRef<MapRef | null>(null);

  const center = useMapViewStore((state) => state.center);
  const currentLocation = useMapViewStore((state) => state.currentLocation);
  const selectedDestination = useMapViewStore((state) => state.selectedDestination);
  const setCurrentLocation = useMapViewStore((state) => state.setCurrentLocation);

  return (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: center.lng,
        latitude: center.lat,
        zoom: MAP_DEFAULT_ZOOM,
      }}
      mapStyle={MAP_STYLE_URL}
      style={{ width: "100%", height: "100%" }}
    >
      <NavigationControl position="bottom-right" showCompass={false} />

      <GeolocateControl
        position="bottom-right"
        trackUserLocation
        onGeolocate={(event) =>
          setCurrentLocation({
            lat: event.coords.latitude,
            lng: event.coords.longitude,
          })
        }
      />

      {children}

      {currentLocation ? (
        <Marker longitude={currentLocation.lng} latitude={currentLocation.lat} anchor="center">
          <div className="h-4 w-4 rounded-full border-2 border-white bg-brand shadow-md" />
        </Marker>
      ) : null}

      {selectedDestination ? (
        <Marker
          longitude={selectedDestination.lng}
          latitude={selectedDestination.lat}
          anchor="bottom"
        >
          <div className="h-8 w-8 -translate-y-1 text-danger">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C7.58 2 4 5.58 4 10c0 5.25 7 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
            </svg>
          </div>
        </Marker>
      ) : null}
    </Map>
  );
}
