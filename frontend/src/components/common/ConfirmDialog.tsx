import {
  CircleAlert,
  ShieldAlert,
  CircleHelp,
  CircleCheck,
} from "lucide-react";

import Modal from "../ui/Modal";
import Button from "../ui/Button";

import { cn } from "../../utils/cn.utils";

type ConfirmVariant = "danger" | "warning" | "info" | "success";

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: ConfirmVariant;
  isLoading?: boolean;
}

const variants = {
  danger: {
    icon: ShieldAlert,
    className: "bg-danger-light text-danger",
  },

  warning: {
    icon: CircleAlert,
    className: "bg-warning-light text-warning",
  },

  info: {
    icon: CircleHelp,
    className: "bg-info-light text-info",
  },

  success: {
    icon: CircleCheck,
    className: "bg-success-light text-success",
  },
};

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  isLoading = false,
}: ConfirmDialogProps) {
  const config = variants[variant];
  const Icon = config.icon;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      isBusy={isLoading}
      closeOnBackdrop={false}
      footer={
        <>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            autoFocus
          >
            {cancelText}
          </Button>

          <Button
            variant={variant === "danger" ? "danger" : "primary"}
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {isLoading ? "Processing..." : confirmText}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className={cn(
            "flex h-12 w-12 shrink-0",
            "items-center justify-center rounded-xl",
            config.className,
          )}
        >
          <Icon size={24} />
        </div>

        <p className="text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      </div>
    </Modal>
  );
}
