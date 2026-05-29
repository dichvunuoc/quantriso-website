
import Hero from '@/components/Hero';
import PartnersBar from '@/components/PartnersBar';
import AppGallery from '@/components/AppGallery';
import FeaturesGrid from '@/components/FeaturesGrid';
import TechStackSection from '@/components/TechStackSection';
import IndustrySection from '@/components/IndustrySection';
import ComparisonTable from '@/components/ComparisonTable';
import AboutSection from '@/components/AboutSection';
import TestimonialSection from '@/components/TestimonialSection';
import CTASection from '@/components/CTASection';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <Hero />
      <PartnersBar />
      <AppGallery />
      <FeaturesGrid />
      <TechStackSection />
      <IndustrySection />
      <ComparisonTable />
      <AboutSection />
      <TestimonialSection />
      <CTASection />
    </div>
  );
};

export default Home;
