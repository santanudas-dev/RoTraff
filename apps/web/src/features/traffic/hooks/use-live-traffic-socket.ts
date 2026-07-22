import { useEffect } from "react";
import { useSocketContext } from "../../../app/providers/socket-provider";
import { useTrafficStore, TrafficSegment } from "../store/traffic.store";

interface BoundingBox {
  minLat: number;
  minLng: number;
  maxLat: number;
  maxLng: number;
}

export function useLiveTrafficSocket(bounds: BoundingBox | null) {
  const { createNamespaceSocket } = useSocketContext();
  const upsertSegment = useTrafficStore((state) => state.upsertSegment);

  useEffect(() => {
    if (!bounds) {
      return;
    }

    const socket = createNamespaceSocket("/traffic");

    socket.on("connect", () => {
      socket.emit("traffic:subscribe-bbox", bounds);
    });

    socket.on("traffic:segment-updated", (segment: TrafficSegment) => {
      upsertSegment(segment);
    });

    return () => {
      socket.disconnect();
    };
  }, [bounds, createNamespaceSocket, upsertSegment]);
}
