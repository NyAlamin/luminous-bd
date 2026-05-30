import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Field = forwardRef<HTMLInputElement, FieldProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div>
        <label className="mb-1.5 block text-sm text-text-secondary">{label}</label>
        <input
          ref={ref}
          className={cn(
            "w-full rounded-lg border bg-surface-2 px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none",
            error ? "border-status-danger" : "border-line focus:border-brand",
            className,
          )}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-status-danger">{error}</p>}
      </div>
    );
  },
);

Field.displayName = "Field";