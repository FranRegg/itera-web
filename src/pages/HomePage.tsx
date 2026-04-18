import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import BrandStrip from "../components/landing/BrandStrip";
import ContactSection from "../components/landing/ContactSection";
import Hero from "../components/landing/Hero";
import ProductGrid from "../components/landing/ProductGrid";
import { useProducts } from "../context/ProductsContext";

export default function HomePage() {
  const { products } = useProducts();
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <ProductGrid products={featuredProducts} />
        <BrandStrip />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
