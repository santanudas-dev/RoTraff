import { RouterProvider } from "react-router-dom";
import { QueryProvider } from "../providers/query-provider";
import { ThemeProvider } from "../providers/theme-provider";
import { SocketProvider } from "../providers/socket-provider";
import { router } from "./route-tree";

export function Root() {
  return (
    <QueryProvider>
      <ThemeProvider>
        <SocketProvider>
          <RouterProvider router={router} />
        </SocketProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
