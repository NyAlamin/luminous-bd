import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { formatPrice } from "@/lib/format";
import { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-brand/50">
      <ImagePlaceholder
        src={product.image}
        alt={product.name}
        sizes="(max-width: 768px) 100vw, 25vw"
        className="aspect-[4/3] w-full"
      />
      <div className="p-4">
        <h3 className="font-semibold text-text-primary">{product.name}</h3>
        <p className="mt-1 text-sm text-text-secondary">{product.shortSpec}</p>
        <p className="mt-2 font-bold text-brand">{formatPrice(product.price)}</p>
        <Link
          href={`/parts/${product.slug}`}
          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-light"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}