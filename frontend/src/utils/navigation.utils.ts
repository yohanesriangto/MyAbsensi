import { UserRole } from "../types/auth.types";
import { ROUTES } from "../constants/routes";

export function getDashboardRoute(role: UserRole): string {
  switch (role) {
    case UserRole.HRD:
      return ROUTES.HRD.DASHBOARD;

    case UserRole.EMPLOYEE:
      return ROUTES.EMPLOYEE.DASHBOARD;

    default:
      return ROUTES.FORBIDDEN;
  }
}
