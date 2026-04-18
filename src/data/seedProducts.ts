import type { Product } from "../types/product";

export const seedProducts: Product[] = [
  {
    id: "iphone-15-128",
    name: "iPhone 15",
    brand: "iPhone",
    capacity: "128GB",
    price: 1450000,
    image: "/products/iphone15.png",
    featured: true
  },
  {
    id: "s24-256",
    name: "Samsung S24",
    brand: "Samsung",
    capacity: "256GB",
    price: 1399000,
    image: "/products/s24.png",
    featured: true
  },
  {
    id: "xiaomi-14t-256",
    name: "Xiaomi 14T",
    brand: "Xiaomi",
    capacity: "256GB",
    price: 999000,
    image: "/products/14t.png",
    featured: false
  }
];
