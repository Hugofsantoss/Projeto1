import { whatsappReservaHref } from "@/content/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappReservaHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a reserva pelo WhatsApp"
      className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-stone-50 shadow-floating transition-transform duration-200 hover:scale-105 active:scale-95 md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="currentColor">
        <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.77.46 3.44 1.27 4.89L2 22l5.25-1.28A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10Zm0 18.13c-1.6 0-3.14-.43-4.47-1.24l-.32-.19-3.15.77.79-3.1-.2-.32a8.12 8.12 0 0 1-1.28-4.42c0-4.52 3.68-8.19 8.2-8.19a8.14 8.14 0 0 1 8.19 8.19c0 4.52-3.68 8.2-8.2 8.2Zm4.5-6.12c-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.28.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.39.11-.51.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28Z" />
      </svg>
    </a>
  );
}
