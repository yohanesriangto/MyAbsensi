import { Link } from "react-router-dom";

import { ShieldAlert, ArrowLeft } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";

import { ROUTES } from "../../constants/routes";

import { getDashboardRoute } from "../../utils/navigation.utils";

export default function ForbiddenPage() {
  const { user } = useAuth();

  const destination = user ? getDashboardRoute(user.role) : ROUTES.LOGIN;

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-danger-light text-danger">
          <ShieldAlert size={38} />
        </div>

        <p className="font-heading text-6xl font-bold text-text-primary">403</p>

        <h1 className="mt-4 text-2xl font-bold">Access Denied</h1>

        <p className="mt-3 leading-relaxed text-text-secondary">
          You do not have permission to access this page. Please return to your
          dashboard.
        </p>

        <Link to={destination} replace className="btn-primary mt-8">
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
