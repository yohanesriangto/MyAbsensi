import type { ReactNode } from "react";

import BrandLogo from "../components/common/BrandLogo";
import { ENV } from "../config/env.config";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-105">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-elevated sm:p-9">
          <div className="mb-8 flex justify-center">
            <BrandLogo />
          </div>
          {children}
        </div>
        <p className="mt-6 text-center text-xs text-text-muted">
          © {new Date().getFullYear()} {ENV.APP_NAME}
        </p>
      </div>
    </main>
  );
}
