import { MessageCircle } from 'lucide-react';
import { ACADEMY_CONTACT, getWhatsAppUrl } from '../data/academyData';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${ACADEMY_CONTACT.name} at ${ACADEMY_CONTACT.phoneDisplay}`}
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#B45309] hover:bg-[#92400E] text-white text-xs sm:text-sm font-semibold shadow-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="whitespace-nowrap">Chat on WhatsApp</span>
    </a>
  );
}
