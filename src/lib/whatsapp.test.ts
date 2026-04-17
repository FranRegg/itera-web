import { buildWhatsAppUrl } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("includes phone in path and encodes the expected message", () => {
    const phone = "5491122334455";
    const productName = "iPhone 15 128GB";
    const url = buildWhatsAppUrl(phone, productName);
    const parsedUrl = new URL(url);
    const encodedMessage = parsedUrl.searchParams.get("text");

    expect(parsedUrl.pathname).toBe(`/${phone}`);
    expect(decodeURIComponent(encodedMessage ?? "")).toBe(
      `Hola, me interesa el ${productName} que vi en la web`
    );
  });
});
