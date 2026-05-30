import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { formatPrice } from "@/lib/format";
import { PartCategory } from "@/lib/types";

export function CategoryCard({ category }: { category: PartCategory }) {
  return (
    <div className="group flex items-center gap-4 rounded-card border border-line bg-surface p-4 transition-colors hover:border-brand/50">
      <ImagePlaceholder
        src={category.image}
        alt={category.name}
        sizes="96px"
        className="h-24 w-24 shrink-0 rounded-lg"
      />
      <div className="min-w-0">
        <h3 className="font-semibold text-text-primary">{category.name}</h3>
        <p className="text-sm text-text-secondary">{category.productCount} Products</p>
        <p className="mt-1 text-sm font-semibold text-brand">
          From {formatPrice(category.priceFrom)}
        </p>
        <Link
          href={`/parts?category=${category.slug}`}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-light"
        >
          View All
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}