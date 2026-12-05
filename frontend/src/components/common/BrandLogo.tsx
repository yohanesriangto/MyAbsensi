import { ClipboardCheck } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  iconOnly?: boolean;
  className?: string;
}

export default function BrandLogo({
  variant = "light",
  iconOnly = false,
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
        <ClipboardCheck size={23} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {!iconOnly && (
        <span
          className={cn(
            "font-heading text-2xl font-bold tracking-tight",
            variant === "dark" ? "text-white" : "text-text-primary",
          )}
        >
          my
          <span
            className={variant === "dark" ? "text-blue-400" : "text-primary"}
          >
            absensi
          </span>
        </span>
      )}
    </div>
  );
}
