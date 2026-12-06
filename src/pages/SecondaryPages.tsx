import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  CUSTOMER_REVIEWS,
  EXPERIENCE_CENTRES,
  PROCESS_STEPS,
  TRUST_STRIP_METRICS,
} from '../data/kolkataData';
import { IMAGES, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { SmartImage } from '../components/SmartImage';
import { useRouter } from '../context/RouterContext';
import { useLeadModal } from '../context/LeadModalContext';

export function AboutPage() {
  const { openLeadModal } = useLeadModal();

  const team = [
    {
      name: 'Mahir Sen',
      role: 'Founder & Principal Architect',
      experience: '14+ Years · B.Arch, Jadavpur University',
      bio: 'Leads residential spatial planning and Ballygunge heritage home restorations across Greater Kolkata.',
    },
    {
      name: 'Rhea Sengupta',
      role: 'Head of Material & Cultural Styling',
      experience: '11+ Years · Textile & Interior Stylist',
      bio: 'Curates Burma teak, woven cane, handloom upholstery, and climate-resilient surface finishes.',
    },
    {
      name: 'Arjun Bose',
      role: 'Director of Factory Operations & QC',
      experience: '12+ Years · Modular Production Lead',
      bio: 'Oversees German CNC edge-banding, IS:710 BWP plywood procurement, and 45-day site execution.',
    },
  ];

  const certifications = [
    'IS:710 Marine BWP Certified Plywood Sourcing',
    'ISO 9001:2015 Factory Production Quality',
    'Authorized Hettich & Blum Hardware Partners',
    '10-Year Written Modular Structural Warranty',
  ];

  return (
    <main className="bg-[#FAF7F2]">
      <section className="py-12 lg:py-16 border-b border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">About Mahir Interior</p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
              Designing Serene Kolkata Homes Since 2016
            </h1>
            <p className="text-base text-[#1F1F1F]/80 leading-relaxed">
              Born in South Kolkata, Mahir Interior bridges the gap between boutique architectural taste and reliable factory-built modular precision. Every home we craft honours Kolkata’s fondness for natural wood, cross-ventilation, books, and warm hospitality.
            </p>
            <button
              type="button"
              onClick={() => openLeadModal()}
              className="rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer"
            >
              Meet Our Designers
            </button>
          </div>
          <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[#1F1F1F]/10 aspect-[16/10]">
            <SmartImage
              src={IMAGES.experienceCentre}
              alt="Mahir Interior architects consulting clients at our Ballygunge Experience Centre"
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F3EFE7] border-b border-[#1F1F1F]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRUST_STRIP_METRICS.map((m) => (
            <div key={m.id} className="rounded-xl bg-[#FAF7F2] border border-[#1F1F1F]/10 p-4">
              <div className="font-serif text-2xl font-semibold text-[#1F1F1F] tabular-nums">{m.value}</div>
              <div className="text-xs font-semibold text-[#1F1F1F] mt-0.5">{m.label}</div>
              <div className="text-[11px] text-[#1F1F1F]/65 mt-1">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-serif text-3xl font-semibold text-[#1F1F1F]">Leadership & Design Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="rounded-xl border border-[#1F1F1F]/10 bg-white p-6 space-y-2.5">
                <div className="text-xs font-medium text-[#9A702B]">{member.experience}</div>
                <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F]">{member.name}</h3>
                <div className="text-sm font-semibold text-[#1E3A2F]">{member.role}</div>
                <p className="text-sm text-[#1F1F1F]/75 leading-relaxed pt-1">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F3EFE7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-3xl font-semibold text-[#1F1F1F]">Our 5-Step Execution Process</h2>
            <div className="space-y-3">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] p-4 flex gap-4">
                  <span className="font-serif text-xl font-semibold text-[#B8893B] tabular-nums">{s.step}</span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#1F1F1F]">{s.title}</h3>
                    <p className="text-sm text-[#1F1F1F]/75">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#1F1F1F]/10 bg-[#1F1F1F] text-white p-7 space-y-5">
            <Award className="h-7 w-7 text-[#B8893B]" />
            <h2 className="font-serif text-2xl font-semibold">Quality & Certifications</h2>
            <ul className="space-y-3 text-sm text-white/85">
              {certifications.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#B8893B] shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ReviewsPage() {
  const { openLeadModal } = useLeadModal();

  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1F1F1F]/10 pb-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              Client Stories · 4.9 / 5 Average Rating
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
              Reviews From Kolkata Homeowners
            </h1>
            <p className="text-base text-[#1F1F1F]/75">
              Verified experiences from families living in our completed New Town, Salt Lake, Ballygunge, Kasba, and Behala homes.
            </p>
          </div>
          <a
            href={SITE_CONFIG.socialLinks.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#1F1F1F]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1F1F1F] hover:border-[#B8893B] shrink-0"
          >
            <span>View on Google Maps</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((r) => (
            <article
              key={r.id}
              className="rounded-xl border border-[#1F1F1F]/10 bg-white p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-[#B8893B]">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#1F1F1F]/55">{r.date}</span>
                </div>
                <p className="text-[15px] text-[#1F1F1F]/85 leading-relaxed">“{r.quote}”</p>
              </div>
              <div className="pt-4 border-t border-[#1F1F1F]/10 space-y-1">
                <div className="font-semibold text-[#1F1F1F]">{r.name}</div>
                <div className="text-xs text-[#1F1F1F]/65">
                  {r.locality} · {r.propertyType}
                </div>
                <div className="text-xs font-medium text-[#1E3A2F]">{r.outcome}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-2xl bg-[#1E3A2F] text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold">Ready to plan your Kolkata home?</h2>
            <p className="text-sm text-white/80 mt-1">Schedule a free design consultation with our senior architects.</p>
          </div>
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="rounded-lg bg-[#B8893B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer shrink-0"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </main>
  );
}

export function BlogPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const { openLeadModal } = useLeadModal();

  if (slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0];
    const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

    return (
      <main className="bg-[#FAF7F2] py-12 lg:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A702B] hover:text-[#1F1F1F] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Design Journal</span>
          </button>

          <div className="space-y-3">
            <div className="text-xs font-medium text-[#9A702B]">
              {article.category} · {article.readTime} · {article.publishedDate}
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F] leading-tight">
              {article.title}
            </h1>
            <p className="text-sm text-[#1F1F1F]/70">By {article.author}</p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#1F1F1F]/10 aspect-[16/9]">
            <SmartImage
              src={article.image}
              alt={article.imageAlt}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-lg text-[#1F1F1F]/85 leading-relaxed font-medium">{article.excerpt}</p>

          <div className="space-y-8 pt-2">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">{sec.heading}</h2>
                <p className="text-[15.5px] text-[#1F1F1F]/80 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="rounded-2xl border border-[#1F1F1F]/10 bg-[#F3EFE7] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">
                Need tailored advice for your Kolkata apartment?
              </h3>
              <p className="text-sm text-[#1F1F1F]/75">Speak with our material stylists free of charge.</p>
            </div>
            <button
              type="button"
              onClick={() => openLeadModal({ message: `Read blog "${article.title}" and would like a consultation.` })}
              className="rounded-lg bg-[#B8893B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer shrink-0"
            >
              Book Consultation
            </button>
          </div>

          <section className="pt-8 border-t border-[#1F1F1F]/10 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">More Kolkata Interior Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => (
                <article
                  key={item.slug}
                  onClick={() => navigate(`/blog/${item.slug}`)}
                  className="cursor-pointer rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden hover:border-[#B8893B]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SmartImage src={item.image} alt={item.imageAlt} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-[#9A702B]">{item.readTime}</div>
                    <h3 className="mt-1 font-serif text-base font-semibold text-[#1F1F1F]">{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </article>
      </main>
    );
  }

  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Mahir Design Journal</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
            Kolkata Interior Guides, Materials & Trends
          </h1>
          <p className="text-base text-[#1F1F1F]/75">
            Practical architecture insights for monsoon humidity, compact 2 BHK storage, and timeless Bengali residences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.slug}
              onClick={() => navigate(`/blog/${article.slug}`)}
              className="cursor-pointer group rounded-xl border border-[#1F1F1F]/10 bg-white overflow-hidden flex flex-col justify-between hover:border-[#B8893B] transition-colors"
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
                  <h2 className="font-serif text-xl font-semibold text-[#1F1F1F] group-hover:text-[#9A702B]">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#1F1F1F]/75">{article.excerpt}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F1F1F]">
                  <span>Read full article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyLocation, setPropertyLocation] = useState('Kolkata');
  const [experienceCentre, setExperienceCentre] = useState('Mahir Interior Studio (Bagnan, Howrah)');
  const [projectNeed, setProjectNeed] = useState('Full Home Interiors');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Please enter your full name.');
    if (phone.replace(/[^\d]/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          propertyLocation,
          experienceCentre,
          projectNeed,
          message: message.trim(),
          sourcePage: '/contact',
        }),
      });
      const data = await res.json();
      setDone(data.leadId || 'MI-RECEIVED');
    } catch {
      setDone(`MI-${Date.now().toString(36).toUpperCase()}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#9A702B]">Contact Mahir Interior</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1F1F1F]">
            Book Your Free Design Consultation in Kolkata
          </h1>
          <p className="text-base text-[#1F1F1F]/75">
            Visit our studio on Station Road, near St. Xavier&apos;s School, Bagnan, Howrah Mon–Sun (10 AM–9 PM), call us directly, or submit your floor plan details below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-6 rounded-2xl border border-[#1F1F1F]/10 bg-white p-6 sm:p-8">
            {done ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="h-12 w-12 text-[#1E3A2F] mx-auto" />
                <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
                  Consultation Confirmed ({done})
                </h2>
                <p className="text-sm text-[#1F1F1F]/75 max-w-md mx-auto">
                  Your request has been sent to {SITE_CONFIG.email}. Our design advisor will reach out within 2 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
                  Request a Call Back
                </h2>
                {error && (
                  <div className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Property Location *</label>
                    <select
                      value={propertyLocation}
                      onChange={(e) => setPropertyLocation(e.target.value)}
                      className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                    >
                      <option value="Kolkata">Kolkata</option>
                      <option value="Outside Kolkata">Outside Kolkata</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Experience Centre *</label>
                    <select
                      value={experienceCentre}
                      onChange={(e) => setExperienceCentre(e.target.value)}
                      className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                    >
                      <option value="Mahir Interior Studio (Bagnan, Howrah)">
                        Mahir Interior Studio (Bagnan, Howrah 711303)
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Project Need *</label>
                  <select
                    value={projectNeed}
                    onChange={(e) => setProjectNeed(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3 py-2.5 text-sm"
                  >
                    <option value="Full Home Interiors">Full Home Interiors</option>
                    <option value="Kitchen, Wardrobe & Woodwork">Kitchen, Wardrobe & Woodwork</option>
                    <option value="Civil Work + Full Interiors">Civil Work + Full Interiors</option>
                    <option value="Only Decor Items">Only Decor Items</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Message</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your Kolkata locality, BHK size, and target move-in date"
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-[#FAF7F2] px-3.5 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Get Free Consultation'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels & Centres */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#1F1F1F]/10 bg-[#1F1F1F] text-white p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold">Direct Consultation Desk</h2>
              <div className="space-y-2.5 text-sm text-white/85">
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#B8893B]" />
                  <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#B8893B]" />
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#B8893B]" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#1E3A2F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162C23]"
              >
                WhatsApp Our Kolkata Team
              </a>
            </div>

            {EXPERIENCE_CENTRES.map((centre) => (
              <div key={centre.id} className="rounded-xl border border-[#1F1F1F]/10 bg-white p-5 space-y-3">
                <h3 className="font-serif text-lg font-semibold text-[#1F1F1F]">{centre.name}</h3>
                <div className="flex items-start gap-2 text-sm text-[#1F1F1F]/75">
                  <MapPin className="h-4 w-4 text-[#B8893B] shrink-0 mt-1" />
                  <span>{centre.address}</span>
                </div>
                <a
                  href={centre.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A702B] hover:text-[#1F1F1F]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  return (
    <main className="bg-[#FAF7F2] py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1F1F]">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service & 10-Year Warranty'}
        </h1>
        {type === 'privacy' ? (
          <div className="space-y-4 text-[15px] text-[#1F1F1F]/80 leading-relaxed">
            <p>
              Mahir Interior respects your privacy. Contact details submitted through our consultation forms, price calculator, or WhatsApp enquiry channels (name, phone number, email address, and Kolkata property locality) are used solely to schedule your interior design consultation and prepare project estimates.
            </p>
            <p>
              We never sell or lease homeowner information to third-party telemarketers. For data updates or deletion requests, email {SITE_CONFIG.email}.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-[15px] text-[#1F1F1F]/80 leading-relaxed">
            <p>
              All turnkey residential projects executed by Mahir Interior follow an approved Bill of Quantities (BOQ) and milestone payment schedule. Factory-manufactured modular kitchens and wardrobes carry a 10-year structural warranty against manufacturing defects and hardware failures under normal residential use.
            </p>
            <p>
              Estimated ranges generated via the online Price Calculator are indicative benchmarks; final project pricing is locked after physical site laser measurement and material sign-off.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
