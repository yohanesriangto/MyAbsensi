import type { ReactNode } from "react";

import Card from "../ui/Card";

import { cn } from "../../utils/cn.utils";

type StatCardVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  variant?: StatCardVariant;
  isLoading?: boolean;
  className?: string;
}

const variants: Record<StatCardVariant, string> = {
  primary: "bg-primary-light text-primary-dark",

  success: "bg-success-light text-success",

  warning: "bg-warning-light text-warning",

  danger: "bg-danger-light text-danger",

  info: "bg-info-light text-info",

  neutral: "bg-gray-100 text-gray-600",
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  variant = "primary",
  isLoading = false,
  className,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "relative h-full overflow-hidden",
        "transition-shadow duration-200",
        "hover:shadow-elevated",
        className,
      )}
      aria-busy={isLoading}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text-secondary">{title}</p>

          {isLoading ? (
            <div
              aria-hidden="true"
              className="mt-4 h-9 w-24 animate-pulse rounded-md bg-gray-200"
            />
          ) : (
            <p className="mt-3 wrap-break-word font-heading text-3xl font-bold tracking-tight text-text-primary tabular-nums">
              {value}
            </p>
          )}
        </div>

        {icon && (
          <div
            aria-hidden="true"
            className={cn(
              "flex h-12 w-12 shrink-0",
              "items-center justify-center",
              "rounded-xl",
              variants[variant],
            )}
          >
            {icon}
          </div>
        )}
      </div>

      {isLoading ? (
        <>
          <div
            aria-hidden="true"
            className="mt-4 h-3 w-3/4 animate-pulse rounded bg-gray-100"
          />

          <span role="status" className="sr-only">
            Loading {title}
          </span>
        </>
      ) : (
        description && (
          <p className="mt-3 text-xs leading-relaxed text-text-secondary">
            {description}
          </p>
        )
      )}
    </Card>
  );
}
