import { Check, ChevronRight, MapPin, Star, ArrowRight } from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  FEATURED_PROJECTS,
  KOLKATA_LOCALITIES,
} from '../data/kolkataData';
import { SmartImage } from '../components/SmartImage';
import { useRouter } from '../context/RouterContext';
import { useLeadModal } from '../context/LeadModalContext';

interface LocalityPageProps {
  slug: string;
}

export function LocalityPage({ slug }: LocalityPageProps) {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();

  const locality =
    KOLKATA_LOCALITIES.find((l) => l.slug === slug) || KOLKATA_LOCALITIES[0];

  const localProjects = FEATURED_PROJECTS.filter((p) => p.localitySlug === locality.slug);
  const displayProjects = localProjects.length > 0 ? localProjects : FEATURED_PROJECTS.slice(0, 2);

  const otherLocalities = KOLKATA_LOCALITIES.filter((l) => l.slug !== locality.slug);

  return (
    <main className="bg-[#FAF7F2]">
      {/* Hero */}
      <section className="py-12 lg:py-16 border-b border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#1F1F1F]/65">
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
            <span>Localities</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#1F1F1F]">{locality.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9A702B]">
                <MapPin className="h-4 w-4" />
                <span>{locality.zone}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F] leading-tight">
                Best Interior Designers in {locality.name}, Kolkata
              </h1>
              <p className="text-base text-[#1F1F1F]/80 leading-relaxed">
                {locality.designFocus} Serving {locality.landmarks} with fixed-price modular kitchens, wardrobes, and full home interiors.
              </p>

              <div className="grid grid-cols-3 gap-4 py-2 border-y border-[#1F1F1F]/10">
                <div>
                  <div className="font-serif text-2xl font-semibold text-[#1F1F1F] tabular-nums">
                    {locality.projectsCompleted}+
                  </div>
                  <div className="text-xs text-[#1F1F1F]/65">Homes Delivered</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-[#1E3A2F] tabular-nums">
                    {locality.rating} / 5
                  </div>
                  <div className="text-xs text-[#1F1F1F]/65">Client Rating</div>
                </div>
                <div>
                  <div className="font-serif text-2xl font-semibold text-[#1F1F1F] tabular-nums">
                    {locality.startingBudget}
                  </div>
                  <div className="text-xs text-[#1F1F1F]/65">Packages From</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      propertyLocation: 'Kolkata',
                      experienceCentre: 'Mahir Interior Studio (Bagnan, Howrah)',
                      message: `Looking for home interiors in ${locality.name}, Kolkata.`,
                    })
                  }
                  className="rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer"
                >
                  Book Free {locality.name} Site Visit
                </button>
                <a
                  href="/price-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/price-calculator');
                  }}
                  className="rounded-lg border border-[#1F1F1F]/20 px-5 py-3 text-sm font-medium text-[#1F1F1F] hover:bg-[#F3EFE7]"
                >
                  Calculate Estimate
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#1F1F1F]/10 aspect-[4/3]">
              <SmartImage
                src={locality.image}
                alt={`Completed residential interior design project in ${locality.name}, Kolkata`}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local Expertise */}
      <section className="py-14 bg-white border-b border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
              Why {locality.name} Homeowners Choose Mahir Interior
            </h2>
            <p className="text-sm text-[#1F1F1F]/75">
              Typical property types we design in {locality.name}: <strong className="text-[#1F1F1F]">{locality.typicalHomes}</strong>.
            </p>
            <ul className="space-y-3 pt-2">
              {locality.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[15px] text-[#1F1F1F]/85">
                  <Check className="h-5 w-5 text-[#B8893B] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#1F1F1F]/10 bg-[#F3EFE7] p-6 space-y-3">
            <div className="flex items-center gap-1 text-[#B8893B]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="font-serif text-lg text-[#1F1F1F] leading-relaxed">
              “{CUSTOMER_REVIEWS[0].quote}”
            </p>
            <div className="text-xs font-semibold text-[#1F1F1F]">
              {CUSTOMER_REVIEWS[0].name} · {CUSTOMER_REVIEWS[0].locality}
            </div>
          </div>
        </div>
      </section>

      {/* Local Projects */}
      <section className="py-14 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
            Recent Homes Near {locality.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.slug}
                onClick={() => navigate(`/portfolio/${project.slug}`)}
                className="cursor-pointer rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden hover:border-[#B8893B] transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SmartImage src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-xs font-medium text-[#9A702B] tabular-nums">
                    {project.locality} · {project.propertyType} · {project.areaSqFt.toLocaleString('en-IN')} sq ft
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">{project.name}</h3>
                  <p className="text-sm text-[#1F1F1F]/75">{project.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Localities */}
      <section className="py-12 bg-[#F3EFE7] border-t border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-4">
            Other Kolkata Localities We Serve
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {otherLocalities.map((loc) => (
              <a
                key={loc.slug}
                href={`/localities/${loc.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/localities/${loc.slug}`);
                }}
                className="flex items-center justify-between rounded-lg border border-[#1F1F1F]/10 bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-medium text-[#1F1F1F] hover:border-[#B8893B]"
              >
                <span>{loc.name}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
