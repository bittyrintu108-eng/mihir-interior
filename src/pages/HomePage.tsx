import { HeroAndAbout } from '../components/home/HeroAndAbout';
import { PortfolioGallerySection } from '../components/home/PortfolioGallerySection';
import { ServicesAndWork } from '../components/home/ServicesAndWork';
import { PortfolioAndStudios } from '../components/home/PortfolioAndStudios';
import { ConversionAndSeo } from '../components/home/ConversionAndSeo';

export function HomePage() {
  return (
    <main>
      <HeroAndAbout />
      <PortfolioGallerySection />
      <ServicesAndWork />
      <PortfolioAndStudios />
      <ConversionAndSeo />
    </main>
  );
}
