"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";

import { WHATSAPP_GREETING, whatsappLink } from "@/lib/whatsapp";

/** Floating click-to-chat button, bottom-right on every page except /contact. */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/contact")) return null;

  return (
    <a
      href={whatsappLink(WHATSAPP_GREETING)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Javeed on WhatsApp"
      title="Chat on WhatsApp"
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-12 items-center gap-2 rounded-full border border-border bg-card pl-3.5 pr-3.5 text-foreground shadow-[0_8px_24px_rgba(28,25,23,0.10)] transition-colors duration-200 hover:border-foreground sm:right-6 sm:pr-4"
    >
      <FaWhatsapp className="h-5 w-5 text-[#15803D]" aria-hidden="true" />
      <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
    </a>
  );
}
