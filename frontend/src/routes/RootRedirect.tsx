import { Navigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import { ROUTES } from "../constants/routes";

import { getDashboardRoute } from "../utils/navigation.utils";

import LoadingScreen from "../components/common/LoadingScreen";

export default function RootRedirect() {
  const { user, isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <LoadingScreen />;
  }

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <Navigate to={getDashboardRoute(user.role)} replace />;
}
