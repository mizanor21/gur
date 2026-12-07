export function formatBDT(amount: number): string {
  return `৳ ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function getLowestPrice(variants: { price: number }[]): number {
  if (!variants.length) return 0;
  return Math.min(...variants.map((v) => v.price));
}

export function getTotalStock(variants: { stock: number }[]): number {
  return variants.reduce((sum, v) => sum + v.stock, 0);
}
