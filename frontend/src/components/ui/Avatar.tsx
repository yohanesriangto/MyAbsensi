import { useState } from "react";

import { UserRound } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface AvatarProps {
  name?: string;
  src?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-20 w-20 text-2xl",
};

function getInitials(name?: string): string {
  if (!name?.trim()) {
    return "";
  }

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export default function Avatar({
  name,
  src,
  size = "md",
  className,
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const initials = getInitials(name);

  const showImage = Boolean(src) && failedSrc !== src;

  return (
    <div
      role="img"
      aria-label={name || "User avatar"}
      className={cn(
        "relative flex shrink-0 items-center justify-center",
        "overflow-hidden rounded-full",
        "bg-primary-light font-semibold text-primary-dark",
        sizes[size],
        className,
      )}
    >
      {showImage && src ? (
        <img
          src={src}
          alt=""
          onError={() => setFailedSrc(src)}
          className="h-full w-full object-cover"
        />
      ) : initials ? (
        initials
      ) : (
        <UserRound className="h-1/2 w-1/2" aria-hidden="true" />
      )}
    </div>
  );
}
