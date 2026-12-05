import { CircleAlert, RefreshCw } from "lucide-react";

import Button from "../ui/Button";

import { cn } from "../../utils/cn.utils";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
}

export default function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load the requested data. Please try again.",
  onRetry,
  isRetrying = false,
  className,
}: ErrorStateProps) {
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
        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-danger-light text-danger"
      >
        <CircleAlert size={30} />
      </div>

      <div role="alert">
        <h3 className="font-heading text-lg font-semibold text-text-primary">
          {title}
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      </div>

      {onRetry && (
        <Button
          variant="outline"
          onClick={onRetry}
          isLoading={isRetrying}
          leftIcon={<RefreshCw size={16} />}
          className="mt-6"
        >
          {isRetrying ? "Retrying..." : "Try Again"}
        </Button>
      )}
    </div>
  );
}
