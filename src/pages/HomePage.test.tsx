import { render, screen } from "@testing-library/react";
import { ProductsProvider } from "../context/ProductsContext";
import { buildWhatsAppUrl } from "../lib/whatsapp";
import HomePage from "./HomePage";

describe("HomePage", () => {
  it("renders premium heading and featured product whatsapp CTA", () => {
    render(
      <ProductsProvider>
        <HomePage />
      </ProductsProvider>
    );

    expect(screen.getByRole("heading", { name: /smartphones premium/i })).toBeInTheDocument();

    const whatsappLink = screen.getAllByRole("link", { name: /consultar por whatsapp/i })[0];
    expect(whatsappLink).toBeInTheDocument();
    expect(whatsappLink).toHaveAttribute("target", "_blank");
    expect(whatsappLink).toHaveAttribute("href", buildWhatsAppUrl("543413055256", "iPhone 15"));
  });
});
