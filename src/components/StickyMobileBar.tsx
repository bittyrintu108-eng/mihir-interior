import { MessageCircle, Phone, FileText } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { useLeadModal } from '../context/LeadModalContext';

export function StickyMobileBar() {
  const { openLeadModal } = useLeadModal();

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mahir Interior on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-full bg-[#1E3A2F] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#162C23] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893B]"
      >
        <MessageCircle className="h-5 w-5 text-[#E8C57B]" />
        <span className="whitespace-nowrap">WhatsApp Us</span>
      </a>

      {/* Sticky Mobile Bottom Bar: Call | WhatsApp | Free Quote (48px height, well under 15% cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-12 bg-[#1F1F1F] text-white border-t border-white/10 grid grid-cols-3 divide-x divide-white/15">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex items-center justify-center gap-1.5 text-xs font-medium hover:bg-white/5 active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-[#B8893B]" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-medium hover:bg-white/5 active:bg-white/10"
        >
          <MessageCircle className="h-4 w-4 text-[#63C18D]" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => openLeadModal()}
          className="flex items-center justify-center gap-1.5 bg-[#B8893B] text-xs font-semibold text-white active:bg-[#9A702B]"
        >
          <FileText className="h-4 w-4" />
          <span>Free Quote</span>
        </button>
      </div>
    </>
  );
}
