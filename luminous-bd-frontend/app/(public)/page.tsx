import { Hero } from "@/components/home/Hero";
import { StatsBar } from "@/components/home/StatsBar";
import { VehicleRange } from "@/components/home/VehicleRange";
import { PartsSection } from "@/components/home/PartsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Partners } from "@/components/home/Partners";
import { CtaBanner } from "@/components/home/CtaBanner";
import { getFeaturedVehicles, getPartCategories } from "@/lib/data";

export default async function Home() {
  const vehicles = await getFeaturedVehicles();
  const partCategories = await getPartCategories();

  return (
    <>
      <Hero />
      <StatsBar />
      <VehicleRange vehicles={vehicles} />
      <PartsSection categories={partCategories} />
      <WhyChooseUs />
      <Partners />
      <CtaBanner />
    </>
  );
}