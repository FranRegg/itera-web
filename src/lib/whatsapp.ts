export function buildWhatsAppUrl(productName: string): string {
  const message = `Hola, me interesa el ${productName} que vi en la web`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
