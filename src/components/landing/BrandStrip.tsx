const brands = ["iPhone", "Samsung", "Xiaomi"];

export default function BrandStrip() {
  return (
    <section id="marcas" className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
      <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Marcas</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {brands.map((brand) => (
          <div
            key={brand}
            className="rounded-2xl border border-gray-100 bg-gray-50 px-6 py-5 text-center text-lg font-medium text-gray-700"
          >
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
}
