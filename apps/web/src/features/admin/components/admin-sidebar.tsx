import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/reports", label: "Reports" },
  { to: "/admin/users", label: "Users" },
];

export function AdminSidebar() {
  return (
    <nav className="flex h-full w-56 flex-col gap-1 border-r border-border-subtle bg-surface-raised p-4">
      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/admin"}
          className={({ isActive }) =>
            `rounded-md px-3 py-2 text-sm font-medium transition ${
              isActive
                ? "bg-brand/10 text-brand"
                : "text-text-secondary hover:bg-surface-sunken hover:text-text-primary"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
