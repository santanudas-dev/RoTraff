import { createContext, ReactNode, useContext, useMemo } from "react";
import { io, Socket } from "socket.io-client";
import { useAuthStore } from "../../features/auth/store/auth.store";

interface SocketContextValue {
  createNamespaceSocket: (namespace: string) => Socket;
}

const SocketContext = createContext<SocketContextValue | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const baseUrl = import.meta.env.VITE_SOCKET_BASE_URL;

  const value = useMemo<SocketContextValue>(
    () => ({
      createNamespaceSocket: (namespace: string) =>
        io(`${baseUrl}${namespace}`, {
          auth: { token: accessToken },
          transports: ["websocket"],
        }),
    }),
    [baseUrl, accessToken],
  );

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
}

export function useSocketContext(): SocketContextValue {
  const context = useContext(SocketContext);

  if (!context) {
    throw new Error("useSocketContext must be used within a SocketProvider");
  }

  return context;
}
