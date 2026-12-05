import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import { getDashboardRoute } from "../utils/navigation.utils";

import LoadingScreen from "../components/common/LoadingScreen";

export default function PublicRoute() {
  const { user, isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <LoadingScreen message="Checking your session..." />;
  }

  if (isAuthenticated && user) {
    return <Navigate to={getDashboardRoute(user.role)} replace />;
  }

  return <Outlet />;
}
