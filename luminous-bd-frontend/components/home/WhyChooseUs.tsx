import { Leaf, PiggyBank, ShieldCheck, Armchair, Headset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { icon: Leaf, title: "Eco Friendly", text: "Zero emissions for cleaner cities." },
  { icon: PiggyBank, title: "High Savings", text: "Low running cost, more daily profit." },
  { icon: ShieldCheck, title: "Reliable & Durable", text: "Built to last in tough conditions." },
  { icon: Armchair, title: "Comfortable Ride", text: "Smooth, safe and comfortable." },
  { icon: Headset, title: "After Sales Support", text: "Nationwide service and support network." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-6 lg:py-8">
      <Container>
        <SectionHeading light eyebrow="Why Choose Luminous BD Ltd">
          Smarter Choice for a <span className="text-brand">Sustainable</span> Future
        </SectionHeading>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-brand-dark">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-gray-900">{feature.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{feature.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}