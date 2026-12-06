import { Instagram, Facebook, Youtube, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { CORE_SERVICES, KOLKATA_LOCALITIES } from '../data/kolkataData';

export function Footer() {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-[#1F1F1F] text-[#FAF7F2] pb-16 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Bio & Socials */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block font-serif text-2xl font-semibold tracking-tight text-white"
            >
              Mahir Interior
            </a>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-sm">
              Residential interior design studio in Kolkata blending Bengal’s warmth and natural materials with precision German-engineered modular craftsmanship.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Interior Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2]/80 hover:border-[#B8893B] hover:text-[#B8893B] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Interior Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2]/80 hover:border-[#B8893B] hover:text-[#B8893B] transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Interior YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2]/80 hover:border-[#B8893B] hover:text-[#B8893B] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Interior Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2]/80 hover:border-[#B8893B] hover:text-[#B8893B] transition-colors text-xs font-bold"
              >
                P
              </a>
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mahir Interior LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF7F2]/80 hover:border-[#B8893B] hover:text-[#B8893B] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              {[
                { label: 'Home', to: '/' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Price Calculator', to: '/price-calculator' },
                { label: 'Client Reviews', to: '/reviews' },
                { label: 'About Us', to: '/about' },
                { label: 'Design Journal', to: '/blog' },
                { label: 'Contact Studio', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => handleLink(e, link.to)}
                    className="hover:text-[#B8893B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-white">Interior Services</h3>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/75">
              {CORE_SERVICES.map((s) => (
                <li key={s.slug}>
                  <a
                    href={s.route}
                    onClick={(e) => handleLink(e, s.route)}
                    className="hover:text-[#B8893B] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Localities & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-white">Kolkata Localities</h3>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-[#FAF7F2]/75">
              {KOLKATA_LOCALITIES.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/localities/${loc.slug}`}
                  onClick={(e) => handleLink(e, `/localities/${loc.slug}`)}
                  className="hover:text-[#B8893B] transition-colors"
                >
                  {loc.name}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-[#FAF7F2]/75">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#B8893B] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.primaryAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#B8893B] shrink-0" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#B8893B] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#B8893B] shrink-0" />
                <span>{SITE_CONFIG.hours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>© {new Date().getFullYear()} Mahir Interior. All rights reserved. Kolkata, West Bengal.</p>
          <div className="flex items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
