import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import { ROUTES } from "../constants/routes";

import type { UserRole } from "../types/auth.types";

import LoadingScreen from "../components/common/LoadingScreen";

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user, isAuthenticated, isInitializing } = useAuth();
  if (isInitializing) {
    return <LoadingScreen message="Restoring your session..." />;
  }
  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.FORBIDDEN} replace />;
  }
  return <Outlet />;
}
