import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import TrustBadges from '@/components/home/TrustBadges';
import BestsellersSection from '@/components/home/BestsellersSection';
import WhyPrumyslSection from '@/components/home/WhyPrumyslSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import SEO from '@/components/SEO';

const Index = () => {
  return (
    <Layout>
      <SEO />
      <HeroSection />
      <TrustBadges />
      <BestsellersSection />
      <WhyPrumyslSection />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;