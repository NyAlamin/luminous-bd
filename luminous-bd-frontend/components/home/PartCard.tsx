import Link from "next/link";
import { cn } from "@/lib/cn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PartCategory } from "@/lib/types";

export function PartCard({
  category,
  light = false,
}: {
  category: PartCategory;
  light?: boolean;
}) {
  return (
    <Link href={`/parts?category=${category.slug}`} className="block h-full">
      <div
        className={cn(
          "group h-full overflow-hidden rounded-card border text-center transition-shadow",
          light
            ? "border-gray-200 bg-white hover:shadow-lg"
            : "border-line bg-surface hover:border-brand/50",
        )}
      >
        <ImagePlaceholder
          src={category.image}
          alt={category.name}
          sizes="(max-width: 768px) 50vw, 16vw"
          className="aspect-[4/3] w-full"
        />
        <div className="p-4">
          <h3 className={cn("text-sm font-semibold", light ? "text-gray-900" : "text-text-primary")}>
            {category.name}
          </h3>
          <p className={cn("mt-1 text-xs", light ? "text-gray-500" : "text-text-secondary")}>
            {category.description}
          </p>
        </div>
      </div>
    </Link>
  );
}