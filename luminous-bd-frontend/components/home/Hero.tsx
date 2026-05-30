import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative h-[520px] w-full overflow-hidden lg:h-[600px]">
      {/* Full-width background image, edge to edge */}
      <Image
        src="/images/hero/rickshaw-hero.png"
        alt="Luminous BD electric rickshaw"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Dark gradient on the left so the text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-base via-base/80 to-transparent" />

      {/* Text sits in the container so it lines up with the navbar logo */}
      <div className="absolute inset-0">
        <Container className="flex h-full flex-col justify-center">
          <div className="max-w-xl">
            <Badge variant="brand" className="mb-4">
              CLEANER. SMARTER. GREENER.
            </Badge>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Electric Tricycle <span className="text-brand">Rickshaw</span> for a{" "}
              <span className="text-brand">Greener</span> Tomorrow
            </h1>

            <p className="mt-4 max-w-md text-text-secondary">
              Reliable, efficient and eco-friendly electric rickshaws built for the
              future of urban mobility.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/vehicles">
                <Button size="lg">
                  Explore Vehicles
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="secondary" size="lg">
                Download Brochure
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}