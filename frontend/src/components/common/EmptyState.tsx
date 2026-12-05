import type { ReactNode } from "react";

import { Inbox } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  title = "No data available",
  description = "There is nothing to display at the moment.",
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center",
        "justify-center px-6 py-14 text-center",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-primary-dark"
      >
        {icon ?? <Inbox size={30} />}
      </div>

      <h3 className="font-heading text-lg font-semibold text-text-primary">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
