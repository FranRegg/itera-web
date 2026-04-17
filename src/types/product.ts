export type ProductBrand = "iPhone" | "Samsung" | "Xiaomi";

export interface Product {
  id: string;
  name: string;
  brand: ProductBrand;
  capacity: string;
  price: number;
  image: string;
  featured: boolean;
}
