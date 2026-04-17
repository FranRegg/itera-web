import type { Product } from "../types/product";

const PRODUCTS_STORAGE_KEY = "products";

export function saveProducts(products: Product[]): void {
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
}

export function loadProducts(fallback: Product[] = []): Product[] {
  const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);

  if (!storedProducts) {
    return fallback;
  }

  try {
    const parsedProducts = JSON.parse(storedProducts);
    return Array.isArray(parsedProducts) ? (parsedProducts as Product[]) : fallback;
  } catch {
    return fallback;
  }
}
