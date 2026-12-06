import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Maximize2 } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '../data/kolkataData';
import { SmartImage } from '../components/SmartImage';
import { LightboxModal } from '../components/LightboxModal';
import { useRouter } from '../context/RouterContext';
import { useLeadModal } from '../context/LeadModalContext';

interface PortfolioPageProps {
  projectSlug?: string;
}

const CATEGORIES: ('All' | PortfolioItem['category'])[] = [
  'All',
  'Full Interior',
  'Kitchen',
  'Bedroom',
  'Living Room',
];

export function PortfolioPage({ projectSlug }: PortfolioPageProps) {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();
  const [filter, setFilter] = useState<'All' | PortfolioItem['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (projectSlug) {
    const project = FEATURED_PROJECTS.find((p) => p.slug === projectSlug) || FEATURED_PROJECTS[0];
    const otherProjects = FEATURED_PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

    return (
      <main className="bg-[#FAF7F2] py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#1F1F1F]/65">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="hover:text-[#1F1F1F]"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                navigate('/portfolio');
              }}
              className="hover:text-[#1F1F1F]"
            >
              Portfolio
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#1F1F1F]">{project.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#1F1F1F]/10 aspect-[4/3]">
              <SmartImage
                src={project.image}
                alt={project.imageAlt}
                priority
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-semibold text-[#9A702B]">
                {project.locality} · {project.style}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
                {project.name}
              </h1>
              <p className="text-[15px] text-[#1F1F1F]/80 leading-relaxed">{project.summary}</p>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#1F1F1F]/10 bg-white p-4 text-sm">
                <div>
                  <div className="text-xs text-[#1F1F1F]/55">Configuration</div>
                  <div className="font-semibold text-[#1F1F1F]">{project.propertyType}</div>
                </div>
                <div>
                  <div className="text-xs text-[#1F1F1F]/55">Carpet Area</div>
                  <div className="font-semibold text-[#1F1F1F] tabular-nums">
                    {project.areaSqFt.toLocaleString('en-IN')} sq ft
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#1F1F1F]/55">Project Value</div>
                  <div className="font-semibold text-[#1F1F1F] tabular-nums">{project.budgetRange}</div>
                </div>
                <div>
                  <div className="text-xs text-[#1F1F1F]/55">Handover Time</div>
                  <div className="font-semibold text-[#1E3A2F] tabular-nums">{project.duration}</div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1F1F1F]">Site Challenge</h2>
                  <p className="mt-1 text-sm text-[#1F1F1F]/75 leading-relaxed">{project.challenge}</p>
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1F1F1F]">Architectural Solution</h2>
                  <p className="mt-1 text-sm text-[#1F1F1F]/75 leading-relaxed">{project.solution}</p>
                </div>
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#1F1F1F]">Key Materials Used</h2>
                  <p className="mt-1 text-sm text-[#1F1F1F]/75">
                    {project.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      message: `Requesting a similar design & BOQ estimate to ${project.name} (${project.locality}).`,
                    })
                  }
                  className="rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer"
                >
                  Request Similar Quote
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/portfolio')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F1F1F]/20 px-4 py-3 text-sm font-medium text-[#1F1F1F] hover:bg-[#F3EFE7] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>All Projects</span>
                </button>
              </div>
            </div>
          </div>

          <section className="pt-10 border-t border-[#1F1F1F]/10">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
              More Kolkata Homes by Mahir Interior
            </h2>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProjects.map((p) => (
                <article
                  key={p.slug}
                  onClick={() => navigate(`/portfolio/${p.slug}`)}
                  className="cursor-pointer rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden hover:border-[#B8893B] transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage src={p.image} alt={p.imageAlt} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-medium text-[#9A702B]">
                      {p.locality} · {p.propertyType}
                    </div>
                    <h3 className="mt-1 font-serif text-lg font-semibold text-[#1F1F1F]">{p.name}</h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  const visibleItems =
    filter === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((i) => i.category === filter);

  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Kolkata Portfolio</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
            Completed Residential Interiors in Kolkata
          </h1>
          <p className="text-base text-[#1F1F1F]/75">
            Explore real homes delivered across Salt Lake, New Town, Ballygunge, Kasba, Rajarhat, and Behala.
          </p>
        </div>

        {/* Case Studies */}
        <section className="space-y-6">
          <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">Featured Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                onClick={() => navigate(`/portfolio/${project.slug}`)}
                className="cursor-pointer group rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden hover:border-[#B8893B] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-medium text-[#9A702B] tabular-nums">
                      {project.locality} · {project.propertyType} · {project.areaSqFt.toLocaleString('en-IN')} sq ft
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#1F1F1F]/75 line-clamp-2">{project.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between text-xs font-semibold text-[#1F1F1F]">
                  <span className="tabular-nums">{project.budgetRange}</span>
                  <span className="inline-flex items-center gap-1 text-[#9A702B]">
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Filterable Room Gallery */}
        <section className="space-y-6 pt-6 border-t border-[#1F1F1F]/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
              Room-by-Room Design Gallery
            </h2>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    filter === cat
                      ? 'bg-[#B8893B] text-white'
                      : 'bg-[#F3EFE7] text-[#1F1F1F]/75 hover:text-[#1F1F1F]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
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
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-medium text-[#9A702B]">
                      {item.category} · {item.styleName} · {item.area}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#1F1F1F]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#1F1F1F]/75 leading-relaxed line-clamp-2">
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
                    <span className="font-semibold text-[#1F1F1F]">Location:</span> {item.locality}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <LightboxModal
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </main>
  );
}
