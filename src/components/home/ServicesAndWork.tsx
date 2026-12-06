import { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Users,
  CheckCircle2,
  Clock,
  MapPin,
  HeartHandshake,
  Check,
} from 'lucide-react';
import {
  CORE_SERVICES,
  FEATURED_PROJECTS,
  KOLKATA_LOCALITIES,
  WHY_CHOOSE_ITEMS,
} from '../../data/kolkataData';
import { SmartImage } from '../SmartImage';
import { useRouter } from '../../context/RouterContext';
import { useLeadModal } from '../../context/LeadModalContext';

const WHY_ICONS = [Award, Users, CheckCircle2, Clock, MapPin, HeartHandshake];

export function ServicesAndWork() {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const workCarouselRef = useRef<HTMLDivElement>(null);

  const activeService = CORE_SERVICES[activeServiceIdx];

  const scrollWork = (direction: 'prev' | 'next') => {
    if (!workCarouselRef.current) return;
    const step = workCarouselRef.current.clientWidth * 0.85;
    workCarouselRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* SECTION 4: OUR SERVICES (Tabbed Interactive Showcase) */}
      <section id="services" className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Our Services</p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Tailored Interior Architecture for Every Room
            </h2>
          </div>

          {/* Service Selector Tabs */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {CORE_SERVICES.map((service, index) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => setActiveServiceIdx(index)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  activeServiceIdx === index
                    ? 'bg-[#1F1F1F] text-white'
                    : 'bg-[#F3EFE7] text-[#1F1F1F]/75 hover:text-[#1F1F1F]'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Showcase Card */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-[#1F1F1F]/10 bg-white p-5 sm:p-8">
            <div className="lg:col-span-6 overflow-hidden rounded-xl aspect-[4/3] lg:aspect-auto">
              <SmartImage
                src={activeService.image}
                alt={activeService.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-2">
              <div className="space-y-4">
                <div className="text-xs font-medium text-[#9A702B]">
                  {activeService.category} · Starting {activeService.startingPrice} · {activeService.timeline}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
                  {activeService.title}
                </h3>
                <p className="text-[15px] text-[#1F1F1F]/80 leading-relaxed">
                  {activeService.heroDescription}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {activeService.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#1F1F1F]/85">
                      <Check className="h-4 w-4 text-[#B8893B] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={activeService.route}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(activeService.route);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B8893B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors"
                >
                  <span>Explore {activeService.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      projectNeed:
                        activeService.slug === 'modular-kitchen-design'
                          ? 'Kitchen, Wardrobe & Woodwork'
                          : 'Full Home Interiors',
                      message: `Enquiring about ${activeService.title} in Kolkata.`,
                    })
                  }
                  className="rounded-lg border border-[#1F1F1F]/20 px-4 py-2.5 text-sm font-medium text-[#1F1F1F] hover:bg-[#F3EFE7] transition-colors cursor-pointer"
                >
                  Get Service Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR WORK (6-Project Kolkata Carousel) */}
      <section className="py-16 lg:py-20 bg-[#F3EFE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Our Work</p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
                Completed Residences Across Kolkata
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollWork('prev')}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] text-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollWork('next')}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] text-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={workCarouselRef}
            className="mt-8 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.slug}
                onClick={() => navigate(`/portfolio/${project.slug}`)}
                className="min-w-[84%] sm:min-w-[46%] lg:min-w-[31.8%] snap-start cursor-pointer group rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] overflow-hidden hover:border-[#B8893B] transition-colors"
              >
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
                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F] group-hover:text-[#9A702B] transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#1F1F1F]/70 line-clamp-2">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE MAHIR INTERIOR */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Why Mahir Interior</p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Built on Transparency & Local Expertise
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const IconComp = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#1F1F1F]/10 bg-white p-6 space-y-3"
                >
                  <IconComp className="h-6 w-6 text-[#B8893B]" strokeWidth={1.6} />
                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#1F1F1F]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: LOCALITIES WE SERVE */}
      <section id="localities" className="py-16 lg:py-20 bg-[#F3EFE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
                Localities We Serve
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
                Interior Designers Across Every Kolkata Neighbourhood
              </h2>
            </div>
            <p className="text-sm text-[#1F1F1F]/70">
              Select your locality to view local projects and turnaround schedules.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1F1F1F]/10 bg-[#FAF7F2] text-xs font-semibold text-[#1F1F1F]/70">
                  <th className="py-3.5 px-5">Locality</th>
                  <th className="py-3.5 px-5">Zone</th>
                  <th className="py-3.5 px-5">Projects Completed</th>
                  <th className="py-3.5 px-5">Client Rating</th>
                  <th className="py-3.5 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F]/10 text-sm">
                {KOLKATA_LOCALITIES.map((loc) => (
                  <tr
                    key={loc.slug}
                    onClick={() => navigate(`/localities/${loc.slug}`)}
                    className="cursor-pointer hover:bg-white transition-colors"
                  >
                    <td className="py-4 px-5 font-semibold text-[#1F1F1F]">{loc.name}</td>
                    <td className="py-4 px-5 text-[#1F1F1F]/75">{loc.zone}</td>
                    <td className="py-4 px-5 font-medium text-[#1F1F1F] tabular-nums">
                      {loc.projectsCompleted}+ homes
                    </td>
                    <td className="py-4 px-5 font-medium text-[#1E3A2F] tabular-nums">
                      {loc.rating} / 5.0
                    </td>
                    <td className="py-4 px-5 text-right">
                      <a
                        href={`/localities/${loc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigate(`/localities/${loc.slug}`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A702B] hover:text-[#1F1F1F]"
                      >
                        <span>View Page</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
