import { useState, useEffect } from 'react';
import {
  Home,
  Users,
  ShieldCheck,
  ReceiptIndianRupee,
  Factory,
  Clock,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { IMAGES } from '../../data/siteConfig';
import { HERO_SHOWCASE_IMAGES, TRUST_STRIP_METRICS } from '../../data/kolkataData';
import { SmartImage } from '../SmartImage';
import { useLeadModal } from '../../context/LeadModalContext';
import { useRouter } from '../../context/RouterContext';

const TRUST_ICONS = [Home, Users, ShieldCheck, ReceiptIndianRupee, Factory, Clock];

export function HeroAndAbout() {
  const { openLeadModal } = useLeadModal();
  const { navigate } = useRouter();

  const [activeSlide, setActiveSlide] = useState(0);
  const [estLocation, setEstLocation] = useState('Kolkata');
  const [estCentre, setEstCentre] = useState('Mahir Interior Studio (Bagnan, Howrah)');
  const [estNeed, setEstNeed] = useState('Full Home Interiors');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE_IMAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const currentHero = HERO_SHOWCASE_IMAGES[activeSlide];

  const handleHeroEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    openLeadModal({
      propertyLocation: estLocation,
      experienceCentre: estCentre,
      projectNeed: estNeed,
    });
  };

  return (
    <>
      {/* SECTION 1: HERO (Interactive 11-Photo Showcase Backdrop + Instant Price Estimate) */}
      <section className="relative overflow-hidden bg-[#1F1F1F] text-[#FAF7F2]">
        <div className="absolute inset-0">
          <SmartImage
            src={currentHero.image}
            alt={currentHero.alt}
            priority
            className="h-full w-full object-cover object-center transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F1F1F]/92 via-[#1F1F1F]/76 to-[#1F1F1F]/58" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-[#FAF7F2]/80">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="hover:text-white transition-colors"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-[#B8893B]" />
            <span className="text-[#E8C57B] font-medium">Interior Designers in Kolkata</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.12] tracking-tight text-white max-w-2xl">
                Best Interior Designers in Kolkata
              </h1>
              <p className="text-base sm:text-lg text-[#FAF7F2]/85 leading-relaxed max-w-xl">
                Premium, value-driven residential interiors blending timeless Bengali heritage craftsmanship with contemporary modular precision—delivered across Kolkata &amp; Howrah in 45 days with a 10-year warranty.
              </p>

              {/* Active Hero Showcase Caption & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/40 backdrop-blur-xs px-4 py-3 max-w-xl">
                <div>
                  <div className="text-[11px] font-semibold text-[#E8C57B] tabular-nums">
                    Featured Design {activeSlide + 1} of {HERO_SHOWCASE_IMAGES.length} · {currentHero.category}
                  </div>
                  <div className="text-sm font-medium text-white">{currentHero.title}</div>
                  <div className="text-xs text-[#FAF7F2]/70">{currentHero.finish}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous hero project"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + HERO_SHOWCASE_IMAGES.length) % HERO_SHOWCASE_IMAGES.length
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next hero project"
                    onClick={() =>
                      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE_IMAGES.length)
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 text-white hover:bg-white/15 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="#detail-gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById('detail-gallery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 backdrop-blur-xs px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                >
                  <span>Explore All 11 Project Designs</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/price-calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/price-calculator');
                  }}
                  className="text-sm font-medium text-[#E8C57B] hover:text-white underline underline-offset-4 transition-colors"
                >
                  Use Cost Calculator
                </a>
              </div>
            </div>

            {/* Right Card: Get Instant Price Estimate */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleHeroEstimate}
                className="rounded-2xl bg-[#FAF7F2] p-6 sm:p-7 text-[#1F1F1F] shadow-2xl border border-[#1F1F1F]/10 space-y-4"
              >
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1F1F]">
                    Get Instant Price Estimate
                  </h2>
                  <p className="mt-1 text-xs text-[#1F1F1F]/70">
                    Share your property details to book a complimentary consultation.
                  </p>
                </div>

                <div>
                  <label htmlFor="hero-location" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Property Location
                  </label>
                  <select
                    id="hero-location"
                    value={estLocation}
                    onChange={(e) => setEstLocation(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  >
                    <option value="Kolkata">Kolkata (Salt Lake, New Town, South &amp; North)</option>
                    <option value="Outside Kolkata">Outside Kolkata (Howrah, Bagnan, Hooghly)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="hero-centre" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Nearest Experience Centre
                  </label>
                  <select
                    id="hero-centre"
                    value={estCentre}
                    onChange={(e) => setEstCentre(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  >
                    <option value="Mahir Interior Studio (Bagnan, Howrah)">
                      Mahir Interior Studio — Station Rd, Bagnan, Howrah 711303
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="hero-need" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Project Need
                  </label>
                  <select
                    id="hero-need"
                    value={estNeed}
                    onChange={(e) => setEstNeed(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  >
                    <option value="Full Home Interiors">Full Home Interiors</option>
                    <option value="Kitchen, Wardrobe & Woodwork">Kitchen, Wardrobe &amp; Woodwork</option>
                    <option value="Civil Work + Full Interiors">Civil Work + Full Interiors</option>
                    <option value="Only Decor Items">Only Decor Items</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] transition-colors cursor-pointer"
                >
                  Book Your Free Consultation
                </button>
              </form>
            </div>
          </div>

          {/* All 11 Project Thumbnails Strip right inside the Hero */}
          <div className="mt-8 pt-5 border-t border-white/15">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#E8C57B]">
                Recent Work Showcase (Click any design to preview)
              </span>
              <span className="text-xs text-[#FAF7F2]/70 tabular-nums">
                11 Real Project Renders
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-11 gap-2">
              {HERO_SHOWCASE_IMAGES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Preview ${item.title}`}
                  className={`group relative overflow-hidden rounded-lg aspect-[4/3] border-2 transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'border-[#B8893B] ring-2 ring-[#B8893B]/50 scale-[1.03]'
                      : 'border-white/20 opacity-80 hover:opacity-100 hover:border-white/60'
                  }`}
                >
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    priority
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO WE ARE (Uses Real Project Photos) */}
      <section className="py-14 lg:py-18 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
                Who We Are · Est. 2016
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F] leading-tight">
                Rooted in Bengal Craftsmanship, Engineered for Modern Living
              </h2>
              <p className="text-[15.5px] text-[#1F1F1F]/80 leading-relaxed">
                Mahir Interior &amp; Designer brings bespoke architectural interiors to families across Kolkata and Howrah—replacing fragmented contractor headaches with calm, end-to-end execution. Whether you are moving into a high-rise apartment in New Town or upgrading a family home in Bagnan, Howrah, our designers plan every room around airflow, monsoon durability, and clean daily storage.
              </p>
              <p className="text-[15.5px] text-[#1F1F1F]/80 leading-relaxed">
                By uniting precision CNC factory woodwork with Bengal’s finest craftsmen, we deliver custom modular kitchens, arch-inlay wardrobes, sculpted POP false ceilings, and complete living suites on fixed itemized budgets—without middlemen markups or hidden escalations.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openLeadModal()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1F1F1F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1E3A2F] transition-colors cursor-pointer"
                >
                  <span>Book Your Free Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 3-Photo Real Project Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5 items-stretch">
              <div className="col-span-7 overflow-hidden rounded-xl aspect-[4/5] bg-[#1F1F1F]">
                <SmartImage
                  src={IMAGES.fb08WoodCanopyBedroom}
                  alt="Wood-paneled bedroom with circular walnut POP canopy and filigree pendant lights"
                  className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-3.5">
                <div className="flex-1 overflow-hidden rounded-xl bg-[#1F1F1F]">
                  <SmartImage
                    src={IMAGES.fb09MintKitchen}
                    alt="Mint and champagne high-gloss L-shaped modular kitchen with lift-up glass cabinets"
                    className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 overflow-hidden rounded-xl bg-[#1F1F1F]">
                  <SmartImage
                    src={IMAGES.fb04ArchWardrobe}
                    alt="Smoked grey oak and white arched swing wardrobe integrated with matching flush door"
                    className="h-full w-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST STRIP (6 Icon Cards) */}
      <section className="py-10 bg-[#F3EFE7] border-y border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TRUST_STRIP_METRICS.map((item, idx) => {
              const IconComponent = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#FAF7F2] border border-[#1F1F1F]/10 p-4 flex flex-col justify-between"
                >
                  <IconComponent className="h-5 w-5 text-[#B8893B] mb-3" strokeWidth={1.75} />
                  <div>
                    <div className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1F1F] tabular-nums">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[#1F1F1F]">
                      {item.label}
                    </div>
                    <div className="mt-1 text-[11.5px] text-[#1F1F1F]/65 leading-snug">
                      {item.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
