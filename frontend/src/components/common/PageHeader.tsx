import type { ReactNode } from "react";

import { ArrowLeft } from "lucide-react";

import Button from "../ui/Button";

import { cn } from "../../utils/cn.utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  onBack?: () => void;
  className?: string;
}

export default function PageHeader({
  title,
  description,
  actions,
  onBack,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4",
        "sm:flex-row sm:items-center",
        "sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {onBack && (
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            aria-label="Go back"
            className="mt-0.5"
          >
            <ArrowLeft size={18} />
          </Button>
        )}

        <div className="min-w-0">
          <h1 className="wrap-break-word font-heading text-2xl font-bold text-text-primary sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              {description}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          {actions}
        </div>
      )}
    </header>
  );
}
