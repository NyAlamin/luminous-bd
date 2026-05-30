import { Vehicle, PartCategory, Product } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

// Server-side fetch helper. Used by server components (home, detail pages).
async function serverFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!res.ok) throw new Error(`API error: ${res.status} on ${path}`);
  return res.json();
}

// Prices come back as strings from the decimal column. Convert to numbers.
function parseVehicle(v: any): Vehicle {
  return { ...v, price: Number(v.price) };
}

function parseProduct(p: any): Product {
  return { ...p, price: Number(p.price) };
}

function parseCategory(c: any): PartCategory {
  return { ...c, priceFrom: Number(c.priceFrom) };
}

// --- Vehicles ---

export async function getFeaturedVehicles(): Promise<Vehicle[]> {
  const data = await serverFetch<any[]>("/vehicles");
  return data.map(parseVehicle);
}

export async function getAllVehicles(): Promise<Vehicle[]> {
  const data = await serverFetch<any[]>("/vehicles");
  return data.map(parseVehicle);
}

export async function getVehicleBySlug(slug: string): Promise<Vehicle | undefined> {
  try {
    const data = await serverFetch<any>(`/vehicles/${slug}`);
    return parseVehicle(data);
  } catch {
    return undefined;
  }
}

export async function getRelatedVehicles(
  category: string,
  excludeSlug: string,
): Promise<Vehicle[]> {
  const all = await serverFetch<any[]>(
    `/vehicles?category=${encodeURIComponent(category)}`,
  );
  return all.map(parseVehicle).filter((v) => v.slug !== excludeSlug).slice(0, 3);
}

// --- Part Categories ---

export async function getPartCategories(): Promise<PartCategory[]> {
  const data = await serverFetch<any[]>("/parts/categories");
  return data.map(parseCategory);
}

// --- Products ---

export async function getProducts(): Promise<Product[]> {
  const data = await serverFetch<any[]>("/parts/products");
  return data.map(parseProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  try {
    const data = await serverFetch<any>(`/parts/products/${slug}`);
    return parseProduct(data);
  } catch {
    return undefined;
  }
}

export async function getRelatedProducts(
  categorySlug: string,
  excludeSlug: string,
): Promise<Product[]> {
  try {
    const data = await serverFetch<any[]>(
      `/parts/products/${excludeSlug}/related?category=${categorySlug}`,
    );
    return data.map(parseProduct);
  } catch {
    return [];
  }
}