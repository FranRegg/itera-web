import { buildWhatsAppUrl } from "./whatsapp";

describe("buildWhatsAppUrl", () => {
  it("builds a WhatsApp URL with the expected encoded message", () => {
    const url = buildWhatsAppUrl("iPhone 15 128GB");

    expect(url).toBe(
      "https://wa.me/?text=Hola%2C%20me%20interesa%20el%20iPhone%2015%20128GB%20que%20vi%20en%20la%20web"
    );
  });
});
