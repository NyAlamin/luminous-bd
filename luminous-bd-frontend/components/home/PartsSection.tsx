import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PartCard } from "./PartCard";
import { PartCategory } from "@/lib/types";

export function PartsSection({ categories }: { categories: PartCategory[] }) {
  return (
    <section className="bg-gray-50 py-6 lg:py-8">
      <Container>
        <SectionHeading
          light
          eyebrow="Parts & Components"
          action={
            <Link
              href="/parts"
              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 transition-colors hover:border-brand hover:text-brand-dark"
            >
              View All Parts
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          High <span className="text-brand">Quality</span> Parts.
          <br />
          Maximum <span className="text-brand">Performance.</span>
        </SectionHeading>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <PartCard key={category.id} category={category} light />
          ))}
        </div>
      </Container>
    </section>
  );
}