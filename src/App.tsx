/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouterProvider, useRouter } from './context/RouterContext';
import { LeadModalProvider } from './context/LeadModalContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicePage } from './pages/ServicePage';
import { LocalityPage } from './pages/LocalityPage';
import { PriceCalculatorPage } from './pages/PriceCalculatorPage';
import {
  AboutPage,
  BlogPage,
  ContactPage,
  LegalPage,
  ReviewsPage,
} from './pages/SecondaryPages';

function RouteView() {
  const { path } = useRouter();
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');

  if (clean === '/' || clean === '/interior-designers-in-kolkata') {
    return <HomePage />;
  }
  if (clean === '/modular-kitchen-interior-designers-in-kolkata') {
    return <ServicePage slug="modular-kitchen-design" />;
  }
  if (clean.startsWith('/services/')) {
    return <ServicePage slug={clean.replace('/services/', '')} />;
  }
  if (clean.startsWith('/localities/')) {
    return <LocalityPage slug={clean.replace('/localities/', '')} />;
  }
  if (clean === '/portfolio') {
    return <PortfolioPage />;
  }
  if (clean.startsWith('/portfolio/')) {
    return <PortfolioPage projectSlug={clean.replace('/portfolio/', '')} />;
  }
  if (clean === '/price-calculator') {
    return <PriceCalculatorPage />;
  }
  if (clean === '/about') {
    return <AboutPage />;
  }
  if (clean === '/reviews') {
    return <ReviewsPage />;
  }
  if (clean === '/blog') {
    return <BlogPage />;
  }
  if (clean.startsWith('/blog/')) {
    return <BlogPage slug={clean.replace('/blog/', '')} />;
  }
  if (clean === '/contact') {
    return <ContactPage />;
  }
  if (clean === '/privacy-policy') {
    return <LegalPage type="privacy" />;
  }
  if (clean === '/terms') {
    return <LegalPage type="terms" />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <LeadModalProvider>
        <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1F1F1F]">
          <Header />
          <div className="flex-1">
            <RouteView />
          </div>
          <Footer />
          <StickyMobileBar />
          <LeadModal />
        </div>
      </LeadModalProvider>
    </RouterProvider>
  );
}
