export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8">
      <div className="mx-auto w-full max-w-6xl px-6 text-sm text-gray-500">
        © {new Date().getFullYear()} itera store. Smartphones premium.
      </div>
    </footer>
  );
}
