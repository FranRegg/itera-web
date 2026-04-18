export default function Navbar() {
  return (
    <header className="border-b border-gray-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <span className="text-lg font-semibold text-gray-900">itera store</span>
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <a href="#destacados" className="transition hover:text-gray-900">
            Destacados
          </a>
          <a href="#marcas" className="transition hover:text-gray-900">
            Marcas
          </a>
          <a href="#contacto" className="transition hover:text-gray-900">
            Contacto
          </a>
        </div>
      </nav>
    </header>
  );
}
