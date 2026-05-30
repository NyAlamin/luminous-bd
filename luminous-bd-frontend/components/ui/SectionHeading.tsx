import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  children,
  action,
  light = false,
}: {
  eyebrow?: string;
  children: ReactNode;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p
            className={cn(
              "mb-2 text-xs font-semibold uppercase tracking-wider",
              light ? "text-brand-dark" : "text-brand",
            )}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={cn(
            "text-3xl font-bold sm:text-4xl",
            light ? "text-gray-900" : "text-text-primary",
          )}
        >
          {children}
        </h2>
      </div>
      {action}
    </div>
  );
}