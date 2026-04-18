import type { Product } from "../../types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section id="destacados" className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
      <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Productos destacados</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
