import { buildWhatsAppUrl } from "../../lib/whatsapp";

const whatsappPhone = "543413055256";

export default function ContactSection() {
  return (
    <section id="contacto" className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
      <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-[0_12px_36px_rgba(17,24,39,0.08)]">
        <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Contacto</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
          Nuestro equipo responde consultas para ayudarte a elegir el smartphone ideal para vos.
        </p>
        <a
          className="mt-6 inline-flex rounded-full border border-gray-900 px-5 py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-900 hover:text-white"
          href={buildWhatsAppUrl(whatsappPhone, "asesoramiento en smartphones premium")}
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </div>
    </section>
  );
}
