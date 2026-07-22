import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../components/admin-sidebar";

export function AdminLayout() {
  return (
    <div className="flex h-screen w-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto bg-surface-sunken p-6">
        <Outlet />
      </main>
    </div>
  );
}
