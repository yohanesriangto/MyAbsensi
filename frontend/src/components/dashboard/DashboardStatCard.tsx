import type { LucideIcon } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface DashboardStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: "primary" | "success" | "warning" | "danger";
  className?: string;
}

const iconStyles = {
  primary: "bg-primary-light text-primary",
  success: "bg-success-light text-success",
  warning: "bg-warning-light text-warning",
  danger: "bg-danger-light text-danger",
};

export default function DashboardStatCard({
  title,
  value,
  icon: Icon,
  description,
  variant = "primary",
  className,
}: DashboardStatCardProps) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-xl border border-border bg-surface p-5 shadow-card",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-xl",
          iconStyles[variant],
        )}
      >
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </div>

      <p className="mt-4 text-sm font-medium text-text-secondary">{title}</p>

      <p className="mt-2 wrap-break-word font-heading text-2xl font-bold tracking-tight text-text-primary">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-xs text-text-muted">{description}</p>
      )}
    </div>
  );
}
