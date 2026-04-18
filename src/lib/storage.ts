import type { Product } from "../types/product";

const PRODUCTS_STORAGE_KEY = "products";

export function saveProducts(products: Product[]): void {
  try {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage write errors to keep UI flows non-blocking.
  }
}

export function loadProducts(fallback: Product[] = []): Product[] {
  let storedProducts: string | null = null;

  try {
    storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
  } catch {
    return fallback;
  }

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
