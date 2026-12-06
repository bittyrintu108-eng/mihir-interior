import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useLeadModal } from '../context/LeadModalContext';
import { CORE_SERVICES, KOLKATA_LOCALITIES } from '../data/kolkataData';

export function Header() {
  const { path, navigate } = useRouter();
  const { openLeadModal } = useLeadModal();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [localitiesOpen, setLocalitiesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
        setLocalitiesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (to: string) => {
    setServicesOpen(false);
    setLocalitiesOpen(false);
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <header
      ref={dropdownRef}
      className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#1F1F1F]/10"
    >
      <div className="mx-auto flex h-12 md:h-16 max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/interior-designers-in-kolkata"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="font-serif text-xl lg:text-2xl font-semibold tracking-tight text-[#1F1F1F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893B] rounded"
        >
          Mahir Interior
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13.5px] font-medium text-[#1F1F1F]/80"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path === '/' || path === '/interior-designers-in-kolkata'
                ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4'
                : ''
            }`}
          >
            Home
          </a>

          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/portfolio');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path.startsWith('/portfolio')
                ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4'
                : ''
            }`}
          >
            Portfolio
          </a>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen((prev) => !prev);
                setLocalitiesOpen(false);
              }}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893B] rounded ${
                path.startsWith('/services') || path === '/modular-kitchen-interior-designers-in-kolkata'
                  ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4'
                  : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown className="h-3.5 w-3.5 transition-transform" />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] p-2 shadow-lg">
                {CORE_SERVICES.map((service) => (
                  <a
                    key={service.slug}
                    href={service.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(service.route);
                    }}
                    className="block rounded-lg px-3.5 py-2 text-sm text-[#1F1F1F]/85 hover:bg-[#F3EFE7] hover:text-[#1F1F1F] transition-colors"
                  >
                    <div className="font-medium">{service.title}</div>
                    <div className="text-xs text-[#1F1F1F]/55">Starting {service.startingPrice}</div>
                  </a>
                ))}
                <div className="mt-1 border-t border-[#1F1F1F]/10 pt-1">
                  <a
                    href="/price-calculator"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('/price-calculator');
                    }}
                    className="block rounded-lg px-3.5 py-2 text-xs font-semibold text-[#9A702B] hover:bg-[#F3EFE7]"
                  >
                    Estimate Interior Cost →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Localities Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLocalitiesOpen((prev) => !prev);
                setServicesOpen(false);
              }}
              aria-expanded={localitiesOpen}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8893B] rounded ${
                path.startsWith('/localities')
                  ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4'
                  : ''
              }`}
            >
              <span>Localities</span>
              <ChevronDown className="h-3.5 w-3.5 transition-transform" />
            </button>

            {localitiesOpen && (
              <div className="absolute left-0 top-full mt-3 w-64 rounded-xl border border-[#1F1F1F]/10 bg-[#FAF7F2] p-2 shadow-lg grid grid-cols-1">
                {KOLKATA_LOCALITIES.map((loc) => (
                  <a
                    key={loc.slug}
                    href={`/localities/${loc.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(`/localities/${loc.slug}`);
                    }}
                    className="flex items-center justify-between rounded-lg px-3.5 py-2 text-sm text-[#1F1F1F]/85 hover:bg-[#F3EFE7] hover:text-[#1F1F1F]"
                  >
                    <span>{loc.name}</span>
                    <span className="text-xs text-[#1F1F1F]/50 tabular-nums">{loc.projectsCompleted}+ homes</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="/reviews"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/reviews');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path === '/reviews' ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4' : ''
            }`}
          >
            Reviews
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/about');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path === '/about' ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4' : ''
            }`}
          >
            About
          </a>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/blog');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path.startsWith('/blog') ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4' : ''
            }`}
          >
            Blog
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1F1F] ${
              path === '/contact' ? 'text-[#1F1F1F] underline decoration-[#B8893B] underline-offset-4' : ''
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => openLeadModal()}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#B8893B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A702B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F1F1F]"
          >
            Get Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center h-10 w-10 rounded-lg text-[#1F1F1F] hover:bg-[#F3EFE7] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1F1F1F]/10 bg-[#FAF7F2] max-h-[80vh] overflow-y-auto px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'Portfolio', to: '/portfolio' },
              { label: 'Price Calculator', to: '/price-calculator' },
              { label: 'Reviews', to: '/reviews' },
              { label: 'About Us', to: '/about' },
              { label: 'Blog', to: '/blog' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.to);
                }}
                className="rounded-lg border border-[#1F1F1F]/10 bg-white px-3 py-2.5 text-sm font-medium text-[#1F1F1F]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-[#1F1F1F]/10">
            <p className="text-xs font-semibold text-[#1F1F1F]/60 mb-2">Core Services</p>
            <div className="grid grid-cols-1 gap-1">
              {CORE_SERVICES.map((s) => (
                <a
                  key={s.slug}
                  href={s.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(s.route);
                  }}
                  className="py-1.5 text-sm text-[#1F1F1F]/85 hover:text-[#9A702B]"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#1F1F1F]/10">
            <p className="text-xs font-semibold text-[#1F1F1F]/60 mb-2">Kolkata Localities</p>
            <div className="grid grid-cols-2 gap-1.5">
              {KOLKATA_LOCALITIES.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/localities/${loc.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(`/localities/${loc.slug}`);
                  }}
                  className="py-1 text-sm text-[#1F1F1F]/85"
                >
                  {loc.name}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openLeadModal();
            }}
            className="w-full rounded-lg bg-[#B8893B] px-4 py-3 text-sm font-semibold text-white"
          >
            Get Free Quote
          </button>
        </div>
      )}
    </header>
  );
}
