import type { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  variant?: "primary" | "success" | "warning" | "danger";
}

const variants = {
  primary: "bg-primary-light text-primary",
  success: "bg-success-light text-success",
  warning: "bg-warning-light text-warning",
  danger: "bg-danger-light text-danger",
};

export default function DashboardStatCard({
  title,
  value,
  description,
  icon: Icon,
  variant = "primary",
}: DashboardStatCardProps) {
  return (
    <div className="min-w-0 rounded-xl border border-border bg-surface p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-text-secondary">{title}</p>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${variants[variant]}`}
        >
          <Icon size={22} strokeWidth={1.8} />
        </div>
      </div>

      <p className="mt-3 font-heading text-3xl font-bold tracking-tight tabular-nums">
        {value}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}
