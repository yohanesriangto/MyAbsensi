import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

import { X } from "lucide-react";

import Button from "./Button";
import { cn } from "../../utils/cn.utils";

type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: ModalSize;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  isBusy?: boolean;
  className?: string;
}

const sizes: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnBackdrop = true,
  closeOnEscape = true,
  isBusy = false,
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleClose = () => {
    if (!isBusy) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      aria-busy={isBusy}
      onCancel={(event) => {
        event.preventDefault();

        if (closeOnEscape) {
          handleClose();
        }
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) {
          handleClose();
        }
      }}
      className={cn(
        "fixed inset-0 m-auto",
        "w-[calc(100%-2rem)]",
        "max-h-[calc(100dvh-2rem)]",
        "overflow-y-auto rounded-2xl",
        "border border-border bg-surface",
        "p-0 text-text-primary shadow-modal",
        "backdrop:bg-slate-950/50",
        "backdrop:backdrop-blur-sm",
        sizes[size],
        className,
      )}
    >
      <div>
        <header className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
          <div className="min-w-0">
            <h2 id={titleId} className="font-heading text-lg font-bold">
              {title}
            </h2>

            {description && (
              <p
                id={descriptionId}
                className="mt-1.5 text-sm leading-relaxed text-text-secondary"
              >
                {description}
              </p>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            disabled={isBusy}
            aria-label="Close dialog"
            className="-mr-2 -mt-1"
          >
            <X size={20} />
          </Button>
        </header>

        <div className="px-6 py-5">{children}</div>

        {footer && (
          <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-border bg-gray-50/50 px-6 py-4">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}
