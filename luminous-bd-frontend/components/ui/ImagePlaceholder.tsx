import Image from "next/image";
import { cn } from "@/lib/cn";
import { ImageIcon } from "lucide-react";

export function ImagePlaceholder({
  src,
  alt = "",
  className,
  label,
  fit = "cover",
  sizes = "100vw",
}: {
  src?: string;
  alt?: string;
  className?: string;
  label?: string;
  fit?: "cover" | "contain";
  sizes?: string;
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden bg-surface-2", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center border border-line bg-surface-2",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2 text-text-muted">
        <ImageIcon className="h-8 w-8" />
        {label && <span className="text-xs">{label}</span>}
      </div>
    </div>
  );
}