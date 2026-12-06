import { useState } from 'react';
import { Maximize2, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../../data/kolkataData';
import { SmartImage } from '../SmartImage';
import { LightboxModal } from '../LightboxModal';
import { useRouter } from '../../context/RouterContext';

const PORTFOLIO_TABS: ('All Designs' | PortfolioItem['category'])[] = [
  'All Designs',
  'Full Interior',
  'Kitchen',
  'Bedroom',
  'Living Room',
];

export function PortfolioGallerySection() {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'All Designs' | PortfolioItem['category']>('All Designs');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredPortfolio =
    activeTab === 'All Designs'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="detail-gallery" className="py-16 lg:py-20 bg-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              Detail-Oriented Portfolio Gallery
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Complete Architectural Showcase by Room &amp; Finish
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {PORTFOLIO_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#B8893B] text-white'
                    : 'bg-[#F3EFE7] text-[#1F1F1F]/75 hover:text-[#1F1F1F]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[#1F1F1F]/70">
            Showing <span className="font-semibold text-[#1F1F1F] tabular-nums">{filteredPortfolio.length}</span> detailed designs · Click any card to inspect full cabinetry, finish &amp; lighting specifications.
          </p>
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              navigate('/portfolio');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A702B] hover:text-[#1F1F1F]"
          >
            <span>View Full Case Studies</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortfolio.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="text-left group rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden hover:border-[#B8893B] transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1F1F]">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-90 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-xs font-medium text-[#9A702B]">
                    {item.category} · {item.styleName} · {item.area}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#1F1F1F]/75 line-clamp-2 leading-relaxed">
                    {item.detailSummary}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-2 border-t border-[#1F1F1F]/10 text-[11.5px] text-[#1F1F1F]/65 space-y-1">
                <div className="truncate">
                  <span className="font-semibold text-[#1F1F1F]">Finish:</span> {item.finish}
                </div>
                <div className="truncate">
                  <span className="font-semibold text-[#1F1F1F]">Lighting:</span> {item.lighting}
                </div>
                <div className="truncate">
                  <span className="font-semibold text-[#1F1F1F]">Locality:</span> {item.locality}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={filteredPortfolio}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </section>
  );
}
