import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  ALL_SERVICES_MAP,
  BLOG_ARTICLES,
  CUSTOMER_REVIEWS,
  FEATURED_PROJECTS,
  HOME_FAQS,
  KOLKATA_LOCALITIES,
} from '../data/kolkataData';

interface RouterContextValue {
  path: string;
  navigate: (to: string, options?: { scrollToId?: string }) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}

function getPageSeo(pathname: string) {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (clean === '/' || clean === '/interior-designers-in-kolkata') {
    return {
      title: 'Best Interior Designers in Kolkata | Mahir Interior',
      description:
        'Looking for top interior designers in Kolkata? Mahir Interior designs custom modular kitchens and full home interiors. Book your free consultation today.',
      canonical: `${SITE_CONFIG.domain}/interior-designers-in-kolkata`,
      breadcrumb: [{ name: 'Home', url: SITE_CONFIG.domain }, { name: 'Interior Designers in Kolkata', url: `${SITE_CONFIG.domain}/interior-designers-in-kolkata` }],
    };
  }

  if (clean === '/modular-kitchen-interior-designers-in-kolkata') {
    return {
      title: 'Modular Kitchen Interior Designers in Kolkata | Mahir Interior',
      description:
        'Custom BWP marine-ply modular kitchens in Kolkata with soft-close Hettich hardware and 10-year warranty. Book your free kitchen consultation today.',
      canonical: `${SITE_CONFIG.domain}/modular-kitchen-interior-designers-in-kolkata`,
      breadcrumb: [
        { name: 'Home', url: SITE_CONFIG.domain },
        { name: 'Modular Kitchens in Kolkata', url: `${SITE_CONFIG.domain}/modular-kitchen-interior-designers-in-kolkata` },
      ],
    };
  }

  if (clean.startsWith('/services/')) {
    const slug = clean.replace('/services/', '');
    const service = ALL_SERVICES_MAP[slug];
    if (service) {
      return {
        title: `${service.title} in Kolkata | Mahir Interior`,
        description: `${service.summary.slice(0, 115)} Book a free consultation with Kolkata’s trusted interior designers.`,
        canonical: `${SITE_CONFIG.domain}${service.route}`,
        breadcrumb: [
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Services', url: `${SITE_CONFIG.domain}/services/complete-home-interiors` },
          { name: service.title, url: `${SITE_CONFIG.domain}${service.route}` },
        ],
      };
    }
  }

  if (clean.startsWith('/localities/')) {
    const slug = clean.replace('/localities/', '');
    const loc = KOLKATA_LOCALITIES.find((l) => l.slug === slug);
    if (loc) {
      return {
        title: `Best Interior Designers in ${loc.name}, Kolkata | Mahir Interior`,
        description: `${loc.projectsCompleted}+ homes delivered in ${loc.name}, Kolkata. Custom modular kitchens, wardrobes & full home interiors. Book a free consultation today.`,
        canonical: `${SITE_CONFIG.domain}/localities/${loc.slug}`,
        breadcrumb: [
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: `Interior Designers in ${loc.name}`, url: `${SITE_CONFIG.domain}/localities/${loc.slug}` },
        ],
      };
    }
  }

  if (clean.startsWith('/portfolio/')) {
    const slug = clean.replace('/portfolio/', '');
    const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
    if (project) {
      return {
        title: `${project.name} (${project.locality}) | Mahir Interior Portfolio`,
        description: `Explore ${project.propertyType} interior design in ${project.locality}, Kolkata (${project.areaSqFt} sq ft) crafted by Mahir Interior.`,
        canonical: `${SITE_CONFIG.domain}/portfolio/${project.slug}`,
        breadcrumb: [
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Portfolio', url: `${SITE_CONFIG.domain}/portfolio` },
          { name: project.name, url: `${SITE_CONFIG.domain}/portfolio/${project.slug}` },
        ],
      };
    }
  }

  if (clean.startsWith('/blog/')) {
    const slug = clean.replace('/blog/', '');
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title} | Mahir Interior Journal`,
        description: article.excerpt.slice(0, 155),
        canonical: `${SITE_CONFIG.domain}/blog/${article.slug}`,
        breadcrumb: [
          { name: 'Home', url: SITE_CONFIG.domain },
          { name: 'Blog', url: `${SITE_CONFIG.domain}/blog` },
          { name: article.title, url: `${SITE_CONFIG.domain}/blog/${article.slug}` },
        ],
      };
    }
  }

  const staticMeta: Record<string, { title: string; description: string; label: string }> = {
    '/portfolio': {
      title: 'Kolkata Home Interior Portfolio & Completed Projects | Mahir Interior',
      description: 'Browse 450+ completed modular kitchens, bedrooms & living rooms across Salt Lake, New Town, Ballygunge, and Kasba. Book a free quote.',
      label: 'Portfolio',
    },
    '/price-calculator': {
      title: 'Home Interior Cost Calculator Kolkata | Mahir Interior',
      description: 'Calculate estimated 2 BHK, 3 BHK & 4 BHK interior design cost in Kolkata instantly. Transparent BOQ & free design consultation.',
      label: 'Price Calculator',
    },
    '/about': {
      title: 'About Mahir Interior | Kolkata Architects & In-House Factory',
      description: 'Meet the Kolkata architects, material stylists, and CNC factory craftsmen behind 450+ homes delivered with a 10-year warranty.',
      label: 'About Us',
    },
    '/reviews': {
      title: 'Client Reviews & Testimonials in Kolkata | Mahir Interior',
      description: 'Read verified reviews from Kolkata homeowners in New Town, Salt Lake, Ballygunge, Kasba, and Behala rated 4.9/5.',
      label: 'Reviews',
    },
    '/blog': {
      title: 'Kolkata Interior Design Blog & Cost Guides | Mahir Interior',
      description: 'Expert guides on modular kitchens, humidity-safe materials, false ceilings, and interior costs in Kolkata.',
      label: 'Blog',
    },
    '/contact': {
      title: 'Contact Mahir Interior | Ballygunge & Salt Lake Experience Centres',
      description: 'Visit our Ballygunge or Salt Lake studios Mon–Sun 10 AM–9 PM or book a free home interior consultation in Kolkata.',
      label: 'Contact',
    },
    '/privacy-policy': {
      title: 'Privacy Policy | Mahir Interior Kolkata',
      description: 'Privacy Policy detailing how Mahir Interior handles residential consultation enquiries in Kolkata.',
      label: 'Privacy Policy',
    },
    '/terms': {
      title: 'Terms & Warranty Policy | Mahir Interior Kolkata',
      description: 'Terms of service, milestone payments, and 10-year modular warranty coverage from Mahir Interior.',
      label: 'Terms of Service',
    },
  };

  const found = staticMeta[clean] || {
    title: 'Best Interior Designers in Kolkata | Mahir Interior',
    description:
      'Looking for top interior designers in Kolkata? Mahir Interior designs custom modular kitchens and full home interiors. Book your free consultation today.',
    label: 'Kolkata Interiors',
  };

  return {
    title: found.title,
    description: found.description,
    canonical: `${SITE_CONFIG.domain}${clean}`,
    breadcrumb: [
      { name: 'Home', url: SITE_CONFIG.domain },
      { name: found.label, url: `${SITE_CONFIG.domain}${clean}` },
    ],
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const navigate = useCallback((to: string, options?: { scrollToId?: string }) => {
    if (typeof window === 'undefined') return;
    if (to !== window.location.pathname) {
      window.history.pushState({}, '', to);
      setPath(to);
    }
    if (options?.scrollToId) {
      setTimeout(() => {
        const el = document.getElementById(options.scrollToId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamically sync SEO tags & Schema.org JSON-LD per route
  useEffect(() => {
    const seo = getPageSeo(path);
    document.title = seo.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
    setMeta('link[rel="canonical"]', 'href', seo.canonical);

    const origin = window.location.origin;
    const jsonLdGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'InteriorDesigner',
          '@id': `${origin}/#organization`,
          name: SITE_CONFIG.brandName,
          url: origin,
          telephone: SITE_CONFIG.phoneDisplay,
          email: SITE_CONFIG.email,
          priceRange: '₹₹₹',
          openingHours: 'Mo-Su 10:00-21:00',
          address: {
            '@type': 'PostalAddress',
            streetAddress: "Station Road, near St. Xavier's School, Bagnan",
            addressLocality: 'Howrah',
            addressRegion: 'WB',
            postalCode: '711303',
            addressCountry: 'IN',
          },
          areaServed: [
            'Kolkata',
            'Salt Lake',
            'New Town',
            'Rajarhat',
            'Ballygunge',
            'Kasba',
            'Behala',
            'Howrah',
            'Garia',
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '450',
          },
          review: CUSTOMER_REVIEWS.slice(0, 3).map((r) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: r.name },
            reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
            reviewBody: r.quote,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: HOME_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: seo.breadcrumb.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: item.url,
          })),
        },
      ],
    };

    let script = document.getElementById('mahir-seo-schema') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'mahir-seo-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLdGraph);
  }, [path]);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
