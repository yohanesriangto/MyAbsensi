import { useId, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "../../utils/cn.utils";

type TooltipPosition = "top" | "bottom" | "left" | "right";

interface TooltipProps {
  content: string;
  children: (descriptionId: string) => ReactNode;
  position?: TooltipPosition;
  className?: string;
}

const positions: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",

  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",

  left: "right-full top-1/2 mr-2 -translate-y-1/2",

  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export default function Tooltip({
  content,
  children,
  position = "top",
  className,
}: TooltipProps) {
  const tooltipId = useId();

  const [isHovered, setIsHovered] = useState(false);

  const [isFocused, setIsFocused] = useState(false);

  const [dismissed, setDismissed] = useState(false);

  const isVisible = (isHovered || isFocused) && !dismissed;

  return (
    <span
      onMouseEnter={() => {
        setIsHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => {
        setIsFocused(true);
        setDismissed(false);
      }}
      onBlur={() => setIsFocused(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setDismissed(true);
        }
      }}
      className={cn("relative inline-flex", className)}
    >
      {children(tooltipId)}

      <span
        id={tooltipId}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-50",
          "w-max max-w-52 rounded-md",
          "bg-sidebar px-3 py-2",
          "text-xs font-medium text-white",
          "shadow-elevated",
          "transition-opacity duration-150",
          positions[position],
          isVisible ? "opacity-100" : "opacity-0",
        )}
      >
        {content}
      </span>
    </span>
  );
}
