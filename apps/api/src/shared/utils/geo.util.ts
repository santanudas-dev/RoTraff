import { GeoPoint } from "../../providers/geocoding/geocoding-provider.interface";

const EARTH_RADIUS_METERS = 6_371_000;

export function haversineDistanceMeters(pointA: GeoPoint, pointB: GeoPoint): number {
  const latitudeDeltaRadians = degreesToRadians(pointB.latitude - pointA.latitude);
  const longitudeDeltaRadians = degreesToRadians(pointB.longitude - pointA.longitude);

  const chordSquared =
    Math.sin(latitudeDeltaRadians / 2) ** 2 +
    Math.cos(degreesToRadians(pointA.latitude)) *
      Math.cos(degreesToRadians(pointB.latitude)) *
      Math.sin(longitudeDeltaRadians / 2) ** 2;

  const angularDistance = 2 * Math.atan2(Math.sqrt(chordSquared), Math.sqrt(1 - chordSquared));

  return Math.round(EARTH_RADIUS_METERS * angularDistance);
}

function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
