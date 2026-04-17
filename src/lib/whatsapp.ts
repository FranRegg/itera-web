export function buildWhatsAppUrl(phone: string, productName: string): string {
  const message = `Hola, me interesa el ${productName} que vi en la web`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
