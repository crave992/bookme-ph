import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { CtaSection } from '@/components/pages/landing/cta-section';
import { FeaturedProvidersSection } from '@/components/pages/landing/featured-providers-section';
import { FeaturesSection } from '@/components/pages/landing/features-section';
import { HeroSection } from '@/components/pages/landing/hero-section';
import { HowItWorksSection } from '@/components/pages/landing/how-it-works-section';
import { ServiceCategoriesSection } from '@/components/pages/landing/service-categories-section';
import { StatsSection } from '@/components/pages/landing/stats-section';

export default function LandingPage() {
  return (
    <div className='min-h-screen bg-gray-50'>
      <Header />
      <HeroSection />
      <ServiceCategoriesSection />
      <FeaturedProvidersSection />
      <HowItWorksSection />
      <FeaturesSection />
      <StatsSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
