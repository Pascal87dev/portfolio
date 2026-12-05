import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export default function WhatsAppButton() {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Bonjour Pascal, j'aimerais parler de mon projet.")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3.5 font-semibold text-[#052e16] shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle size={22} aria-hidden />
      <span className="hidden sm:inline">Discuter sur WhatsApp</span>
    </a>
  );
}
