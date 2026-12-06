import { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
  Star,
  ExternalLink,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  CUSTOMER_REVIEWS,
  EXPERIENCE_CENTRES,
} from '../../data/kolkataData';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SmartImage } from '../SmartImage';
import { useRouter } from '../../context/RouterContext';

export function PortfolioAndStudios() {
  const { navigate } = useRouter();
  const [reviewIdx, setReviewIdx] = useState(0);
  const blogSliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    if (!ref.current) return;
    const step = ref.current.clientWidth * 0.8;
    ref.current.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const activeReview = CUSTOMER_REVIEWS[reviewIdx];

  return (
    <>
      {/* SECTION 9: VISIT OUR EXPERIENCE CENTRE */}
      <section className="py-16 lg:py-20 bg-[#F3EFE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              Experience Centre
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
              Visit Our Design Studio &amp; Material Library
            </h2>
          </div>

          {EXPERIENCE_CENTRES.map((centre) => (
            <div
              key={centre.id}
              className="mt-8 rounded-2xl border border-[#1F1F1F]/10 bg-[#FAF7F2] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="aspect-[16/9] overflow-hidden">
                    <SmartImage
                      src={centre.image}
                      alt={centre.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
                      {centre.name}
                    </h3>

                    <div className="space-y-2.5 text-sm text-[#1F1F1F]/80">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-[#B8893B] shrink-0 mt-1" />
                        <span>{centre.address}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-[#B8893B] shrink-0" />
                        <a href={`tel:${centre.phone.replace(/\s+/g, '')}`} className="hover:underline">
                          {centre.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 text-[#B8893B] shrink-0" />
                        <span>{centre.hours}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#1F1F1F]/10">
                      <p className="text-xs font-semibold text-[#1F1F1F] mb-1.5">Studio Specialties</p>
                      <ul className="space-y-1 text-xs text-[#1F1F1F]/75">
                        {centre.specialties.map((spec) => (
                          <li key={spec}>· {spec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 sm:pb-7">
                  <a
                    href={centre.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1F1F1F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1E3A2F] transition-colors"
                  >
                    <span>Get Directions on Google Maps</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-[320px] lg:min-h-full bg-[#EAE3D5] border-t lg:border-t-0 lg:border-l border-[#1F1F1F]/10">
                <iframe
                  title={`${centre.shortName} Google Map`}
                  src={centre.mapEmbedUrl}
                  loading="lazy"
                  className="h-full w-full min-h-[320px] border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 10: CUSTOMER REVIEWS */}
      <section className="py-16 lg:py-20 bg-[#1F1F1F] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E8C57B]">
                Client Testimonials · 4.9 / 5 Average Rating
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-white">
                Words From Kolkata &amp; Howrah Homeowners
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.socialLinks.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#E8C57B] hover:text-white underline underline-offset-4"
              >
                Read Google Reviews
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setReviewIdx((prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length)
                  }
                  aria-label="Previous review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setReviewIdx((prev) => (prev + 1) % CUSTOMER_REVIEWS.length)}
                  aria-label="Next review"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
              <div className="flex items-center gap-1 text-[#B8893B]" aria-label={`${activeReview.rating} out of 5 stars`}>
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
                <span className="ml-2 text-xs font-medium text-[#FAF7F2]/70 tabular-nums">
                  {activeReview.rating}.0 · {activeReview.date}
                </span>
              </div>

              <blockquote className="font-serif text-xl sm:text-2xl text-white leading-relaxed">
                “{activeReview.quote}”
              </blockquote>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <div className="font-semibold text-white">{activeReview.name}</div>
                  <div className="text-xs text-[#FAF7F2]/70">
                    {activeReview.locality} · {activeReview.propertyType}
                  </div>
                </div>
                <div className="text-xs font-medium text-[#E8C57B]">
                  {activeReview.outcome}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-5 lg:pt-0 lg:pl-7 space-y-2.5">
              <p className="text-xs font-semibold text-[#FAF7F2]/60 mb-2">More Verified Homes</p>
              {CUSTOMER_REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReviewIdx(i)}
                  className={`w-full text-left rounded-lg px-3.5 py-2.5 transition-colors cursor-pointer ${
                    reviewIdx === i ? 'bg-white/15 text-white' : 'text-[#FAF7F2]/70 hover:bg-white/5'
                  }`}
                >
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-[#FAF7F2]/55">{r.locality}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: BLOG PREVIEW (6-Card Slider) */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Design Journal</p>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
                Kolkata Home Interior Guides &amp; Trends
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollSlider(blogSliderRef, 'prev')}
                aria-label="Previous articles"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F1F1F]/20 bg-white text-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider(blogSliderRef, 'next')}
                aria-label="Next articles"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F1F1F]/20 bg-white text-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={blogSliderRef}
            className="mt-8 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                onClick={() => navigate(`/blog/${article.slug}`)}
                className="min-w-[84%] sm:min-w-[46%] lg:min-w-[31.8%] snap-start cursor-pointer group rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden flex flex-col justify-between hover:border-[#B8893B] transition-colors"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-medium text-[#9A702B]">
                      {article.category} · {article.readTime}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] leading-snug group-hover:text-[#9A702B] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#1F1F1F]/70 line-clamp-2">{article.excerpt}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F1F1F] group-hover:text-[#B8893B]">
                    <span>Read full article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
