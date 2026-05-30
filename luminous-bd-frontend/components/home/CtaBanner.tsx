import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="bg-white pb-16 lg:pb-20">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 rounded-card bg-gradient-to-r from-brand-dark to-base p-8 lg:flex-row lg:p-10">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand-light">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text-primary">Join the Electric Revolution</h2>
              <p className="mt-1 text-sm text-text-secondary">
                Partner with Luminous BD Ltd for reliable vehicles and quality parts for your business.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/contact">
              <Button>
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary">Contact Us</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}