import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import {
  ADVANTAGES_LIST,
  EXTENDED_SERVICES,
  HOME_FAQS,
  PROCESS_STEPS,
  SEO_CONTENT_BLOCKS,
} from '../../data/kolkataData';
import { useRouter } from '../../context/RouterContext';
import { useLeadModal } from '../../context/LeadModalContext';

export function ConversionAndSeo() {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* SECTION 12: FAQ ACCORDION (with FAQPage schema in RouterContext) */}
      <section className="py-16 lg:py-20 bg-[#F3EFE7]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Everything You Need to Know Before Starting
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium text-[#1F1F1F] hover:bg-white/60 transition-colors cursor-pointer"
                  >
                    <span className="font-serif text-lg font-semibold">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B8893B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[15px] text-[#1F1F1F]/80 leading-relaxed border-t border-[#1F1F1F]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 13: WHAT ARE THE ADVANTAGES */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              The Mahir Advantage
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Why Hiring a Dedicated Design Firm Pays for Itself
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADVANTAGES_LIST.map((adv, idx) => (
              <div
                key={adv.title}
                className="rounded-xl border border-[#1F1F1F]/10 bg-white p-6 space-y-2.5"
              >
                <div className="text-xs font-semibold text-[#B8893B] tabular-nums">
                  0{idx + 1}.
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">{adv.title}</h3>
                <p className="text-sm text-[#1F1F1F]/75 leading-relaxed">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14: SERVICE LINKS GRID */}
      <section className="py-14 lg:py-16 bg-[#F3EFE7] border-y border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F]">
            Interior Design Services in Kolkata
          </h2>
          <p className="mt-2 text-sm text-[#1F1F1F]/75 max-w-2xl">
            Explore dedicated room solutions, modular kitchen layouts, and wardrobe systems crafted for Kolkata homes.
          </p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {EXTENDED_SERVICES.map((service) => (
              <a
                key={service.slug}
                href={service.route}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(service.route);
                }}
                className="flex items-center justify-between rounded-lg border border-[#1F1F1F]/10 bg-[#FAF7F2] px-4 py-3 text-sm font-medium text-[#1F1F1F] hover:border-[#B8893B] hover:text-[#9A702B] transition-colors"
              >
                <span className="truncate">{service.shortTitle}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: OUR PROCESS (5-Step Timeline) */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Our Process</p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              From First Sketch to Key Handover in Five Clear Steps
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-5 gap-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-[#1F1F1F]/10 bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-serif text-2xl font-semibold text-[#B8893B] tabular-nums">
                    {item.step}
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#1F1F1F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1F1F1F]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: CTA BANNER */}
      <section className="py-14 bg-[#1E3A2F] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Get your quick, tailored estimate for your Kolkata home.
            </h2>
            <p className="text-sm text-[#FAF7F2]/80">
              Free floor-plan review, material walkthrough, and transparent itemized BOQ.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openLeadModal()}
              className="rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors cursor-pointer"
            >
              Get Free Quote
            </button>
            <a
              href="/price-calculator"
              onClick={(e) => {
                e.preventDefault();
                navigate('/price-calculator');
              }}
              className="rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Open Price Calculator
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 17: SEO CONTENT BLOCKS */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          {SEO_CONTENT_BLOCKS.map((block) => (
            <article
              key={block.heading}
              className="border-b border-[#1F1F1F]/10 pb-8 last:border-b-0 last:pb-0 space-y-3"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
                {block.heading}
              </h2>
              <p className="text-[15.5px] text-[#1F1F1F]/80 leading-relaxed">{block.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
