import { NavLink, useNavigate } from "react-router-dom";

import { LogOut, X, PanelLeftClose, PanelLeftOpen } from "lucide-react";

import BrandLogo from "../components/common/BrandLogo";

import { useAuth } from "../hooks/useAuth";

import { getNavigation, PROFILE_NAVIGATION } from "../constants/navigation";

import type { NavigationItem } from "../constants/navigation";

import { ROUTES } from "../constants/routes";
import { cn } from "../utils/cn.utils";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export default function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const navigation = getNavigation(user.role);

  const handleLogout = () => {
    onCloseMobile();
    logout();

    navigate(ROUTES.LOGIN, {
      replace: true,
    });
  };

  const renderNavigationItem = (item: NavigationItem) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={onCloseMobile}
        title={item.label}
        aria-label={item.label}
        className={({ isActive }) =>
          cn(
            "flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200",
            collapsed && "lg:justify-center lg:px-0",
            isActive
              ? "bg-primary-light font-semibold text-primary"
              : "text-text-secondary hover:bg-sidebar-hover hover:text-text-primary",
          )
        }
      >
        <Icon
          size={20}
          strokeWidth={1.8}
          className="shrink-0"
          aria-hidden="true"
        />

        <span className={cn("whitespace-nowrap", collapsed && "lg:hidden")}>
          {item.label}
        </span>
      </NavLink>
    );
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Tutup menu navigasi"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-border bg-sidebar text-text-primary transition-[width,transform] duration-300",
          "lg:sticky lg:top-0 lg:z-30 lg:h-dvh lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "lg:w-20" : "lg:w-64",
        )}
      >
        <div
          className={cn(
            "flex h-20 shrink-0 items-center justify-between border-b border-border px-5",
            collapsed && "lg:justify-center lg:px-0",
          )}
        >
          <BrandLogo variant="light" className={cn(collapsed && "lg:hidden")} />

          {collapsed && (
            <BrandLogo
              variant="light"
              iconOnly
              className="hidden lg:inline-flex"
            />
          )}

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup sidebar"
            className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-sidebar-hover hover:text-text-primary lg:hidden"
          >
            <X size={20} />
          </button>
        </div>
        <nav
          aria-label="Navigasi utama"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          <div className="space-y-1.5">
            {navigation.map(renderNavigationItem)}
          </div>
        </nav>
        <div className="space-y-1.5 border-t border-border p-3">
          {renderNavigationItem(PROFILE_NAVIGATION)}
          <button
            type="button"
            onClick={handleLogout}
            title="Keluar"
            aria-label="Keluar"
            className={cn(
              "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:bg-danger-light hover:text-danger",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            <LogOut size={20} strokeWidth={1.8} className="shrink-0" />

            <span className={cn(collapsed && "lg:hidden")}>Keluar</span>
          </button>
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? "Perluas sidebar" : "Perkecil sidebar"}
            aria-label={collapsed ? "Perluas sidebar" : "Perkecil sidebar"}
            aria-expanded={!collapsed}
            className={cn(
              "hidden min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary transition-colors hover:bg-sidebar-hover hover:text-text-primary lg:flex",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            {collapsed ? (
              <PanelLeftOpen size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}

            {!collapsed && <span>Perkecil menu</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
