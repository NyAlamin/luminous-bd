import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ProductActions } from "@/components/parts/ProductActions";
import { RelatedProducts } from "@/components/parts/RelatedProducts";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = await getRelatedProducts(product.categorySlug, product.slug);

  return (
    <div className="bg-base py-10">
      <Container>
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-text-secondary">
          <Link href="/" className="hover:text-text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/parts" className="hover:text-text-primary">Parts</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-text-primary">{product.name}</span>
        </nav>

        {/* Top: image + main info */}
        <div className="grid gap-8 lg:grid-cols-2">
          <ImagePlaceholder
            src={product.image}
            alt={product.name}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-square w-full rounded-card border border-line"
          />

          <div>
            {product.inStock !== false ? (
              <Badge variant="success">In Stock</Badge>
            ) : (
              <Badge variant="danger">Out of Stock</Badge>
            )}

            <h1 className="mt-3 text-3xl font-bold">{product.name}</h1>
            <p className="mt-2 text-text-secondary">
              {product.description ?? product.shortSpec}
            </p>

            <p className="mt-5 text-3xl font-bold text-brand">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-text-muted">Including VAT &amp; Tax</p>

            {/* Cart + Wishlist */}
            <ProductActions />

            {/* Key features */}
            {product.features && product.features.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-3 font-semibold">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Specifications */}
        {product.specs && product.specs.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-5 text-xl font-bold">
              <span className="text-brand">Specifications</span>
            </h2>
            <div className="overflow-hidden rounded-card border border-line">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((spec, i) => (
                    <tr
                      key={spec.label}
                      className={i % 2 === 0 ? "bg-surface" : "bg-surface-2"}
                    >
                      <td className="w-1/3 px-5 py-3 text-text-secondary">{spec.label}</td>
                      <td className="px-5 py-3 font-medium text-text-primary">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Related products */}
        <RelatedProducts products={related} />
      </Container>
    </div>
  );
}