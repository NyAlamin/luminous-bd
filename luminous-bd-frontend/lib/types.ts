export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  price: number;
  image: string;
  range: string;
  chargeTime: string;
  topSpeed: string;
  passengerCapacity: number;
  batteryType?: string;
  motorType?: string;
  loadCapacity?: string;
  warranty?: string;
  description?: string;
  images?: string[];
  specs?: { label: string; value: string }[];
  features?: string[];
}

export interface PartCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
  priceFrom: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  shortSpec: string;
  price: number;
  image: string;
  description?: string;
  inStock?: boolean;
  specs?: { label: string; value: string }[];
  features?: string[];
}