export function formatPrice(amount: number | string): string {
  return `৳${Number(amount).toLocaleString("en-BD")}`;
}