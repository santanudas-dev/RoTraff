import { useEffect, useState } from "react";
import { useSocketContext } from "../../../app/providers/socket-provider";
import { ReportCategory } from "@smart-traffic/shared";

export interface IncidentAlert {
  id: string;
  category: ReportCategory;
  location: { lat: number; lng: number };
}

export function useIncidentAlerts() {
  const { createNamespaceSocket } = useSocketContext();
  const [latestAlert, setLatestAlert] = useState<IncidentAlert | null>(null);

  useEffect(() => {
    const socket = createNamespaceSocket("/reports");

    socket.on("reports:new-report", (alert: IncidentAlert) => {
      setLatestAlert(alert);
    });

    return () => {
      socket.disconnect();
    };
  }, [createNamespaceSocket]);

  return latestAlert;
}
