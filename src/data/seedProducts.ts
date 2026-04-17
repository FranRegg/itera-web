import type { Product } from "../types/product";

export const seedProducts: Product[] = [
  {
    id: "iphone-15-128gb",
    name: "iPhone 15",
    brand: "iPhone",
    capacity: "128GB",
    price: 999,
    image: "/images/iphone-15-128gb.jpg",
    featured: true
  },
  {
    id: "samsung-s24-256gb",
    name: "Samsung S24",
    brand: "Samsung",
    capacity: "256GB",
    price: 949,
    image: "/images/samsung-s24-256gb.jpg",
    featured: true
  },
  {
    id: "xiaomi-14t-256gb",
    name: "Xiaomi 14T",
    brand: "Xiaomi",
    capacity: "256GB",
    price: 699,
    image: "/images/xiaomi-14t-256gb.jpg",
    featured: false
  }
];
