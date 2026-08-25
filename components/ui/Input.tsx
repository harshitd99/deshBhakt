import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<
  HTMLInputElement,
  InputProps
>(
  (
    {
      label,
      error,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id ??
      label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-xl border border-slate-300",
            "bg-white px-4 py-3",
            "text-sm text-slate-950",
            "placeholder:text-slate-400",
            "outline-none",
            "transition-all",
            "focus:border-orange-500",
            "focus:ring-4 focus:ring-orange-500/10",
            "disabled:cursor-not-allowed disabled:bg-slate-50",
            error && "border-red-400 focus:border-red-500",
            className
          )}
          {...props}
        />

        {error && (
          <p className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";