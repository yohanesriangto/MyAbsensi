import type { HTMLAttributes } from "react";

import { cn } from "../../utils/cn.utils";

type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-600",

  primary: "bg-primary-light text-primary-dark",

  success: "bg-success-light text-success",

  warning: "bg-warning-light text-warning",

  danger: "bg-danger-light text-danger",

  info: "bg-info-light text-info",
};

export default function Badge({
  children,
  variant = "default",
  dot = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center gap-1.5",
        "whitespace-nowrap rounded-full",
        "px-2.5 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
        />
      )}

      {children}
    </span>
  );
}
