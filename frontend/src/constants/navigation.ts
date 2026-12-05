import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardCheck,
  History,
  UserRound,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { ROUTES } from "./routes";
import { UserRole } from "../types/auth.types";

export interface NavigationItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

export const HRD_NAVIGATION: NavigationItem[] = [
  {
    label: "Beranda",
    path: ROUTES.HRD.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    label: "Data Karyawan",
    path: ROUTES.HRD.EMPLOYEES,
    icon: Users,
  },
  {
    label: "Absensi",
    path: ROUTES.HRD.ATTENDANCES,
    icon: CalendarCheck,
  },
];

export const EMPLOYEE_NAVIGATION: NavigationItem[] = [
  {
    label: "Beranda",
    path: ROUTES.EMPLOYEE.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    label: "Absen Sekarang",
    path: ROUTES.EMPLOYEE.CHECK_IN,
    icon: ClipboardCheck,
  },
  {
    label: "Riwayat Absensi",
    path: ROUTES.EMPLOYEE.HISTORY,
    icon: History,
  },
];

export const PROFILE_NAVIGATION: NavigationItem = {
  label: "Profil Saya",
  path: ROUTES.PROFILE,
  icon: UserRound,
};

export function getNavigation(role: UserRole): NavigationItem[] {
  switch (role) {
    case UserRole.HRD:
      return HRD_NAVIGATION;

    case UserRole.EMPLOYEE:
      return EMPLOYEE_NAVIGATION;

    default:
      return [];
  }
}
