import { useId, useState } from "react";

import type { InputHTMLAttributes, ReactNode } from "react";

import { Eye, EyeOff, CircleAlert } from "lucide-react";

import { cn } from "../../utils/cn.utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  type = "text",
  id,
  required,
  disabled,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();

  const inputId = id ?? generatedId;

  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  const inputType = isPassword && showPassword ? "text" : type;

  const descriptionId = error
    ? `${inputId}-error`
    : helperText
      ? `${inputId}-helper`
      : undefined;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-primary"
        >
          {label}

          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-text-muted"
          >
            {leftIcon}
          </div>
        )}

        <input
          {...props}
          id={inputId}
          type={inputType}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          className={cn(
            "h-11 w-full rounded-lg border bg-white px-4",
            "text-sm text-text-primary",
            "placeholder:text-text-muted",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-2",
            "disabled:cursor-not-allowed disabled:bg-gray-100",
            error
              ? "border-danger focus:border-danger focus:ring-danger/10"
              : "border-border focus:border-primary focus:ring-primary/10",
            leftIcon && "pl-10",
            (rightIcon || isPassword) && "pr-11",
            className,
          )}
        />

        {isPassword ? (
          <button
            type="button"
            disabled={disabled}
            onClick={() => setShowPassword((previous) => !previous)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-3 flex items-center text-text-muted hover:text-text-primary"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        ) : (
          rightIcon && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-text-muted"
            >
              {rightIcon}
            </div>
          )
        )}
      </div>

      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-danger"
        >
          <CircleAlert size={14} className="shrink-0" />

          {error}
        </p>
      ) : (
        helperText && (
          <p id={`${inputId}-helper`} className="text-xs text-text-secondary">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
