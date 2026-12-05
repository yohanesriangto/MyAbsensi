import { Link } from "react-router-dom";

import { FileQuestion, ArrowLeft } from "lucide-react";

import { ROUTES } from "../../constants/routes";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary-light text-primary">
          <FileQuestion size={38} />
        </div>

        <p className="font-heading text-6xl font-bold">404</p>

        <h1 className="mt-4 text-2xl font-bold">Page Not Found</h1>

        <p className="mt-3 leading-relaxed text-text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link to={ROUTES.ROOT} replace className="btn-primary mt-8">
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
