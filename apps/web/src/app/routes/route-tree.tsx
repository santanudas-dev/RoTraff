import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "../../features/map/pages/home-page";
import { NavigationPage } from "../../features/routing/pages/navigation-page";
import { LoginPage } from "../../features/auth/pages/login-page";
import { RegisterPage } from "../../features/auth/pages/register-page";
import { AdminLayout } from "../../features/admin/pages/admin-layout";
import { AdminDashboardPage } from "../../features/admin/pages/admin-dashboard-page";
import { ProtectedRoute } from "./protected-route";

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/navigation", element: <NavigationPage /> },
    ],
  },
  { path: "/auth/login", element: <LoginPage /> },
  { path: "/auth/register", element: <RegisterPage /> },
  {
    element: <ProtectedRoute allowedRoles={["ADMIN", "MODERATOR"]} />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [{ index: true, element: <AdminDashboardPage /> }],
      },
    ],
  },
]);
