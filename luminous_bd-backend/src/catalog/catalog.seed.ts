import { DataSource } from "typeorm";
import { Vehicle } from "./vehicles/vehicle.entity";
import { PartCategory } from "./parts/part-category.entity";
import { Product } from "./parts/product.entity";

export async function seedCatalog(dataSource: DataSource) {
  const vehicleRepo = dataSource.getRepository(Vehicle);
  const categoryRepo = dataSource.getRepository(PartCategory);
  const productRepo = dataSource.getRepository(Product);

  // Only seed if tables are empty
  const vehicleCount = await vehicleRepo.count();
  if (vehicleCount > 0) return;

  console.log("Seeding catalog...");

  // Vehicles
  const vehicles = await vehicleRepo.save([
    {
      slug: "city-passenger-rickshaw",
      name: "City Passenger Rickshaw",
      category: "Passenger Rickshaw",
      shortDescription: "Comfortable ride for passengers in city and urban areas.",
      description: "Ideal for daily city rides with maximum comfort, reliability and zero emissions.",
      price: 245000,
      image: "/images/vehicles/city-passenger-rickshaw.png",
      range: "100 km",
      chargeTime: "4 Hrs",
      topSpeed: "45 km/h",
      passengerCapacity: 4,
      batteryType: "Lithium",
      motorType: "BLDC",
      loadCapacity: "400 kg",
      warranty: "2 Years",
      specs: [
        { label: "Motor Type", value: "BLDC Motor (1500W)" },
        { label: "Battery Type", value: "Lithium Iron Phosphate (LiFePO4)" },
        { label: "Battery Capacity", value: "72V 100Ah" },
        { label: "Charging Time", value: "4 Hours" },
        { label: "Range", value: "100 km per charge" },
        { label: "Top Speed", value: "45 km/h" },
        { label: "Passenger Capacity", value: "4 Persons" },
        { label: "Load Capacity", value: "400 kg" },
        { label: "Brake System", value: "Front Disc, Rear Drum" },
        { label: "Warranty", value: "2 Years or 20,000 KM" },
      ],
      features: [
        "Powerful BLDC motor for smooth rides",
        "Long battery life with fast charging",
        "Comfortable seating for 4 passengers",
        "Strong, heavy duty steel frame",
        "Digital dashboard with live info",
      ],
    },
    {
      slug: "deluxe-passenger-rickshaw",
      name: "Deluxe Passenger Rickshaw",
      category: "Passenger Rickshaw",
      shortDescription: "Premium comfort with extra space and durability.",
      price: 290000,
      image: "/images/vehicles/deluxe-passenger-rickshaw.png",
      range: "120 km",
      chargeTime: "3-4 Hrs",
      topSpeed: "50 km/h",
      passengerCapacity: 4,
      batteryType: "Lithium",
      motorType: "BLDC",
      loadCapacity: "450 kg",
      warranty: "2 Years",
    },
    {
      slug: "cargo-rickshaw",
      name: "Cargo Rickshaw",
      category: "Cargo Rickshaw",
      shortDescription: "Strong and efficient for daily cargo and goods transport.",
      price: 195000,
      image: "/images/vehicles/cargo-rickshaw.png",
      range: "90 km",
      chargeTime: "5 Hrs",
      topSpeed: "40 km/h",
      passengerCapacity: 1,
      batteryType: "Lead Acid",
      motorType: "BLDC",
      loadCapacity: "500 kg",
      warranty: "2 Years",
    },
    {
      slug: "highway-rickshaw",
      name: "Highway Rickshaw",
      category: "Highway Rickshaw",
      shortDescription: "Powerful performance for long routes and highway rides.",
      price: 265000,
      image: "/images/vehicles/highway-rickshaw.png",
      range: "130 km",
      chargeTime: "4 Hrs",
      topSpeed: "55 km/h",
      passengerCapacity: 4,
      batteryType: "Lithium",
      motorType: "BLDC",
      loadCapacity: "400 kg",
      warranty: "2 Years",
    },
  ]);

  console.log(`Seeded ${vehicles.length} vehicles`);

  // Part categories
  const categories = await categoryRepo.save([
    { slug: "motors", name: "Motors", description: "High efficiency and powerful BLDC motors.", priceFrom: 12500 },
    { slug: "controllers", name: "Controllers", description: "Smart controllers for smooth performance.", priceFrom: 6800 },
    { slug: "batteries", name: "Batteries", description: "Long life, fast charging lithium battery packs.", priceFrom: 38500 },
    { slug: "battery-components", name: "Battery Components", description: "BMS, chargers, connectors and more.", priceFrom: 2400 },
    { slug: "charging-solutions", name: "Charging Solutions", description: "Fast and safe charging equipment.", priceFrom: 5600 },
    { slug: "wheels-tyres", name: "Wheels & Tyres", description: "Durable tyres for all road conditions.", priceFrom: 2450 },
    { slug: "brake-system", name: "Brake System", description: "Reliable braking parts and assemblies.", priceFrom: 1800 },
    { slug: "suspension-parts", name: "Suspension Parts", description: "Shock absorbers and suspension components.", priceFrom: 3200 },
    { slug: "electrical-parts", name: "Electrical Parts", description: "Wiring, connectors and electrical components.", priceFrom: 450 },
    { slug: "body-parts", name: "Body Parts", description: "Frames, panels and body components.", priceFrom: 1500 },
    { slug: "lighting-indicators", name: "Lighting & Indicators", description: "Headlights, indicators and signal lights.", priceFrom: 350 },
    { slug: "other-parts", name: "Other Parts", description: "Throttle, switches, lights, brake and more.", priceFrom: 250 },
  ]);

  console.log(`Seeded ${categories.length} categories`);

  // Helper to find a category by slug
  const cat = (slug: string) => categories.find((c) => c.slug === slug)!;

  // Products
  const products = await productRepo.save([
    { slug: "1000w-bldc-motor", name: "1000W BLDC Motor", categorySlug: "motors", categoryId: cat("motors").id, shortSpec: "High efficiency motor", price: 24500, inStock: true, specs: [{ label: "Power", value: "1000W" }, { label: "Voltage", value: "60V / 72V" }, { label: "Type", value: "BLDC" }, { label: "Warranty", value: "1 Year" }], features: ["High efficiency brushless design", "Strong low-end torque", "Low maintenance and long life"] },
    { slug: "1200w-bldc-motor", name: "1200W BLDC Motor", categorySlug: "motors", categoryId: cat("motors").id, shortSpec: "Heavy duty performance", price: 28900 },
    { slug: "smart-controller-48v-60v", name: "Smart Controller 48V/60V", categorySlug: "controllers", categoryId: cat("controllers").id, shortSpec: "Intelligent and efficient", price: 12800 },
    { slug: "programmable-controller-72v", name: "Programmable Controller 72V", categorySlug: "controllers", categoryId: cat("controllers").id, shortSpec: "Tunable performance", price: 15600 },
    { slug: "lithium-battery-60v-45ah", name: "Lithium Battery 60V 45Ah", categorySlug: "batteries", categoryId: cat("batteries").id, shortSpec: "Long life and high performance", price: 38500 },
    { slug: "lithium-battery-72v-50ah", name: "Lithium Battery 72V 50Ah", categorySlug: "batteries", categoryId: cat("batteries").id, shortSpec: "Extended range pack", price: 46000 },
    { slug: "battery-charger-60v-15a", name: "Battery Charger 60V 15A", categorySlug: "battery-components", categoryId: cat("battery-components").id, shortSpec: "Fast and safe charging", price: 6800 },
    { slug: "bms-60v-40a", name: "BMS 60V 40A", categorySlug: "battery-components", categoryId: cat("battery-components").id, shortSpec: "Battery management system", price: 2400 },
    { slug: "fast-charging-dock", name: "Fast Charging Dock", categorySlug: "charging-solutions", categoryId: cat("charging-solutions").id, shortSpec: "Quick charge support", price: 5600 },
    { slug: "375-12-tubeless-tyre", name: "3.75-12 Tubeless Tyre", categorySlug: "wheels-tyres", categoryId: cat("wheels-tyres").id, shortSpec: "Durable and grip strong", price: 2450 },
    { slug: "alloy-wheel-set", name: "Alloy Wheel Set", categorySlug: "wheels-tyres", categoryId: cat("wheels-tyres").id, shortSpec: "Lightweight alloy rims", price: 8900 },
    { slug: "front-disc-brake-kit", name: "Front Disc Brake Kit", categorySlug: "brake-system", categoryId: cat("brake-system").id, shortSpec: "Reliable stopping power", price: 1800 },
    { slug: "hydraulic-shock-absorber", name: "Hydraulic Shock Absorber", categorySlug: "suspension-parts", categoryId: cat("suspension-parts").id, shortSpec: "Smooth ride control", price: 3200 },
    { slug: "wiring-harness-set", name: "Wiring Harness Set", categorySlug: "electrical-parts", categoryId: cat("electrical-parts").id, shortSpec: "Complete wiring kit", price: 450 },
    { slug: "steel-body-frame", name: "Steel Body Frame", categorySlug: "body-parts", categoryId: cat("body-parts").id, shortSpec: "Heavy duty steel frame", price: 1500 },
    { slug: "led-headlight-set", name: "LED Headlight Set", categorySlug: "lighting-indicators", categoryId: cat("lighting-indicators").id, shortSpec: "Bright and long lasting", price: 350 },
    { slug: "throttle-assembly", name: "Throttle Assembly", categorySlug: "other-parts", categoryId: cat("other-parts").id, shortSpec: "Smooth throttle response", price: 250 },
  ]);

  console.log(`Seeded ${products.length} products`);

  // Update product counts on categories
  for (const category of categories) {
    const count = products.filter((p) => p.categorySlug === category.slug).length;
    await categoryRepo.update(category.id, { productCount: count });
  }

  console.log("Catalog seed complete");
}