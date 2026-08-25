import * as React from "react";
import { cn } from "@/lib/utils";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  TextareaProps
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
    const textareaId =
      id ??
      label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "min-h-32 w-full resize-y rounded-xl",
            "border border-slate-300",
            "bg-white px-4 py-3",
            "text-sm text-slate-950",
            "placeholder:text-slate-400",
            "outline-none",
            "transition-all",
            "focus:border-orange-500",
            "focus:ring-4 focus:ring-orange-500/10",
            error &&
              "border-red-400 focus:border-red-500",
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

Textarea.displayName = "Textarea";