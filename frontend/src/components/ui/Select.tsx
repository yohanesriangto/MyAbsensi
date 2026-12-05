import { useId } from "react";

import type { SelectHTMLAttributes } from "react";

import { ChevronDown, CircleAlert } from "lucide-react";

import { cn } from "../../utils/cn.utils";

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  helperText?: string;
}

export default function Select({
  label,
  options,
  placeholder,
  error,
  helperText,
  id,
  required,
  disabled,
  className,
  ...props
}: SelectProps) {
  const generatedId = useId();

  const selectId = id ?? generatedId;

  const descriptionId = error
    ? `${selectId}-error`
    : helperText
      ? `${selectId}-helper`
      : undefined;

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-text-primary"
        >
          {label}

          {required && <span className="ml-1 text-danger">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          {...props}
          id={selectId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          className={cn(
            "h-11 w-full appearance-none rounded-lg border",
            "bg-white pl-4 pr-10 text-sm text-text-primary",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-2",
            "disabled:cursor-not-allowed disabled:bg-gray-100",
            error
              ? "border-danger focus:ring-danger/10"
              : "border-border focus:border-primary focus:ring-primary/10",
            className,
          )}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
      </div>

      {error ? (
        <p
          id={`${selectId}-error`}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-danger"
        >
          <CircleAlert size={14} />
          {error}
        </p>
      ) : (
        helperText && (
          <p id={`${selectId}-helper`} className="text-xs text-text-secondary">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}
