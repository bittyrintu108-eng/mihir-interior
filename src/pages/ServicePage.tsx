import { Check, ChevronRight, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { ALL_SERVICES_MAP, CORE_SERVICES, PORTFOLIO_ITEMS } from '../data/kolkataData';
import { SmartImage } from '../components/SmartImage';
import { useRouter } from '../context/RouterContext';
import { useLeadModal } from '../context/LeadModalContext';

interface ServicePageProps {
  slug: string;
}

export function ServicePage({ slug }: ServicePageProps) {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();

  const service = ALL_SERVICES_MAP[slug] || CORE_SERVICES[0];
  const relatedGallery = PORTFOLIO_ITEMS.slice(0, 3);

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
            <span>Services</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#1F1F1F]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
                {service.category} · Kolkata
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F] leading-tight">
                {service.title} in Kolkata
              </h1>
              <p className="text-base text-[#1F1F1F]/80 leading-relaxed">
                {service.heroDescription}
              </p>

              <div className="flex flex-wrap gap-6 py-2 text-sm">
                <div>
                  <div className="text-xs text-[#1F1F1F]/60">Starting From</div>
                  <div className="font-serif text-2xl font-semibold text-[#1F1F1F] tabular-nums">
                    {service.startingPrice}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#1F1F1F]/60">Typical Handover</div>
                  <div className="font-serif text-2xl font-semibold text-[#1E3A2F] tabular-nums">
                    {service.timeline}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openLeadModal({
                      projectNeed:
                        service.category === 'Kitchen Layout' || service.category === 'Wardrobe System'
                          ? 'Kitchen, Wardrobe & Woodwork'
                          : 'Full Home Interiors',
                      message: `Interested in ${service.title} for my home in Kolkata.`,
                    })
                  }
                  className="rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors cursor-pointer"
                >
                  Book Free {service.shortTitle} Consultation
                </button>
                <a
                  href="/price-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/price-calculator');
                  }}
                  className="rounded-lg border border-[#1F1F1F]/20 px-5 py-3 text-sm font-medium text-[#1F1F1F] hover:bg-[#F3EFE7] transition-colors"
                >
                  Estimate Cost
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#1F1F1F]/10 aspect-[4/3]">
              <SmartImage
                src={service.image}
                alt={service.imageAlt}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features & Materials */}
      <section className="py-14 lg:py-16 bg-white border-b border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
              Key Design Features & Specifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.bullets.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-3 rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] p-4"
                >
                  <Check className="h-5 w-5 text-[#B8893B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#1F1F1F]">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#1F1F1F]/10 bg-[#F3EFE7] p-6 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-[#1F1F1F]">
              Humidity-Safe Material Standards
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1F1F1F]/80">
              {service.materials.map((m) => (
                <li key={m} className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#1E3A2F] shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#1F1F1F]/10 flex items-center gap-2 text-xs font-medium text-[#1F1F1F]/70">
              <Clock className="h-4 w-4 text-[#B8893B]" />
              <span>Includes 10-year modular warranty & 48-point handover inspection</span>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-14 lg:py-16 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
              Recent {service.shortTitle} Inspirations
            </h2>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                navigate('/portfolio');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9A702B] hover:text-[#1F1F1F]"
            >
              <span>Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedGallery.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <SmartImage src={item.image} alt={item.imageAlt} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#9A702B] font-medium">
                    {item.styleName} · {item.locality}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-[#1F1F1F]">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-14 bg-[#F3EFE7]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
            Frequently Asked Questions: {service.title}
          </h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] p-5 space-y-2"
              >
                <h3 className="font-serif text-lg font-semibold text-[#1F1F1F]">{faq.question}</h3>
                <p className="text-sm text-[#1F1F1F]/80 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#1E3A2F] text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Planning {service.title} in Kolkata?
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Book a free site visit or experience centre walkthrough today.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="shrink-0 rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer"
          >
            Get Free Quote
          </button>
        </div>
      </section>
    </main>
  );
}
