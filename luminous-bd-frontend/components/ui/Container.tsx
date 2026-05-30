import { cn } from "@/lib/cn";
import { HTMLAttributes } from "react";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10", className)}
      {...props}
    />
  );
}