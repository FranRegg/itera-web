import { buildWhatsAppUrl } from "../../lib/whatsapp";
import type { Product } from "../../types/product";

const whatsappPhone = "543413055256";

const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_12px_36px_rgba(17,24,39,0.08)]">
      <p className="text-sm text-gray-500">{product.brand}</p>
      <h3 className="mt-2 text-2xl font-semibold text-gray-900">{product.name}</h3>
      <p className="mt-1 text-base text-gray-600">{product.capacity}</p>
      <p className="mt-6 text-2xl font-semibold tracking-tight text-gray-900">{priceFormatter.format(product.price)}</p>
      <a
        className="mt-6 inline-flex rounded-full bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
        href={buildWhatsAppUrl(whatsappPhone, product.name)}
        target="_blank"
        rel="noreferrer"
      >
        Consultar por WhatsApp
      </a>
    </article>
  );
}
