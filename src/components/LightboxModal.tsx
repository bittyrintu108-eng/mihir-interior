import { useEffect } from 'react';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PortfolioItem } from '../data/kolkataData';
import { SmartImage } from './SmartImage';
import { useLeadModal } from '../context/LeadModalContext';

interface LightboxModalProps {
  items: PortfolioItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onChangeIndex }: LightboxModalProps) {
  const { openLeadModal } = useLeadModal();

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF7F2] shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black/90 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Visual Frame */}
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[480px] bg-[#1F1F1F] flex items-center justify-center">
          <SmartImage
            src={item.image}
            alt={item.imageAlt}
            className="h-full w-full max-h-[540px] object-contain lg:object-cover"
          />
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous design"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/90 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next design"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black/90 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Architectural Detail Specs Panel */}
        <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="text-xs font-semibold text-[#9A702B]">
              {item.category} · {item.styleName} · {item.area}
            </div>
            <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F] leading-snug pr-8">
              {item.title}
            </h3>
            <p className="text-sm text-[#1F1F1F]/80 leading-relaxed">{item.detailSummary}</p>

            <div className="space-y-2.5 rounded-xl border border-[#1F1F1F]/10 bg-white p-4 text-xs">
              <div>
                <span className="font-semibold text-[#1F1F1F]">Locality: </span>
                <span className="text-[#1F1F1F]/75">{item.locality}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1F1F1F]">Primary Finish: </span>
                <span className="text-[#1F1F1F]/75">{item.finish}</span>
              </div>
              <div>
                <span className="font-semibold text-[#1F1F1F]">Lighting Setup: </span>
                <span className="text-[#1F1F1F]/75">{item.lighting}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#1F1F1F]">
                Key Architectural & Carpentry Details
              </div>
              <ul className="space-y-2">
                {item.specifications.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-xs text-[#1F1F1F]/80 leading-relaxed">
                    <Check className="h-3.5 w-3.5 text-[#B8893B] shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-2 border-t border-[#1F1F1F]/10 flex items-center justify-between gap-3">
            <span className="text-xs text-[#1F1F1F]/55 tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                openLeadModal({
                  projectNeed:
                    item.category === 'Kitchen'
                      ? 'Kitchen, Wardrobe & Woodwork'
                      : 'Full Home Interiors',
                  message: `Interested in "${item.title}" (${item.styleName} · ${item.finish}).`,
                });
              }}
              className="rounded-lg bg-[#B8893B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors cursor-pointer"
            >
              Get Quote for This Design
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
