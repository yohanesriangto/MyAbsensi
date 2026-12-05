import { LoaderCircle } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
  centered?: boolean;
  className?: string;
}

const sizes = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-9 w-9",
};

export default function LoadingSpinner({
  size = "md",
  message,
  centered = false,
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center gap-3",
        centered && "min-h-40 w-full flex-col justify-center py-8",
        className,
      )}
    >
      <LoaderCircle
        aria-hidden="true"
        className={cn("shrink-0 animate-spin text-primary", sizes[size])}
      />

      {message ? (
        <p className="text-sm text-text-secondary">{message}</p>
      ) : (
        <span className="sr-only">Loading...</span>
      )}
    </div>
  );
}
