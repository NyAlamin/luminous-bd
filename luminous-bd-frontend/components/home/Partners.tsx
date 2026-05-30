import { Container } from "@/components/ui/Container";

const partners = ["Rajshahi", "Runner", "Marcel", "Dayang", "Walton"];

export function Partners() {
  return (
    <section className="border-t border-gray-200 bg-gray-50 py-12">
      <Container>
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <h2 className="shrink-0 text-2xl font-bold text-gray-900">
            Together for a <span className="text-brand">Greener</span> Tomorrow
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {partners.map((partner) => (
              <span
                key={partner}
                className="text-lg font-semibold text-gray-400 transition-colors hover:text-gray-700"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}