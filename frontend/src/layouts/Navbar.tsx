import { Link, useLocation } from "react-router-dom";

import { Menu, ChevronDown, CalendarDays } from "lucide-react";

import { useAuth } from "../hooks/useAuth";

import { ROUTES } from "../constants/routes";

import { getNavigation, PROFILE_NAVIGATION } from "../constants/navigation";

interface NavbarProps {
  onOpenMobile: () => void;
}

export default function Navbar({ onOpenMobile }: NavbarProps) {
  const { user, isHrd } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const fullName =
    user.employee?.fullName || (isHrd ? "Administrator" : user.employeeId);

  const roleLabel = isHrd ? "HRD" : "Karyawan";

  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  const navigation = [...getNavigation(user.role), PROFILE_NAVIGATION];

  const currentPage = navigation.find(
    (item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`),
  );

  const pageTitle = currentPage?.label || "Halaman";

  const currentDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-20 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Buka menu navigasi"
          className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-background hover:text-text-primary lg:hidden"
        >
          <Menu size={23} />
        </button>

        <span className="truncate text-sm font-semibold text-text-primary">
          {pageTitle}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-4 sm:gap-6">
        <div className="hidden items-center gap-2 text-sm text-text-secondary xl:flex">
          <CalendarDays size={17} strokeWidth={1.8} />

          <span>{currentDate}</span>
        </div>

        <div className="hidden h-8 w-px bg-border xl:block" />

        <Link
          to={ROUTES.PROFILE}
          aria-label="Buka profil saya"
          className="flex items-center gap-3 rounded-lg p-1.5 transition-colors hover:bg-background"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary">
            {initials}
          </div>

          <div className="hidden max-w-40 text-left sm:block">
            <p className="truncate text-sm font-semibold text-text-primary">
              {fullName}
            </p>

            <p className="mt-0.5 text-xs text-text-secondary">{roleLabel}</p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-text-muted sm:block"
            aria-hidden="true"
          />
        </Link>
      </div>
    </header>
  );
}
