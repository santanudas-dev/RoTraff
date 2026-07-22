export function formatDuration(durationSeconds: number): string {
  const totalMinutes = Math.round(durationSeconds / 60);

  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  return remainingMinutes > 0 ? `${hours} hr ${remainingMinutes} min` : `${hours} hr`;
}

export function formatDistance(distanceMeters: number): string {
  const kilometers = distanceMeters / 1000;
  return kilometers < 1 ? `${Math.round(distanceMeters)} m` : `${kilometers.toFixed(1)} km`;
}

export function formatEta(etaIsoString: string): string {
  return new Date(etaIsoString).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}
