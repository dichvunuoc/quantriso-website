
import Hero from '../components/Hero';
import AppGallery from '../components/AppGallery';
import FeaturesGrid from '../components/FeaturesGrid';
import ServicesGrid from '../components/ServicesGrid';
import AboutSection from '../components/AboutSection';
import IndustrySection from '../components/IndustrySection';
import TestimonialSection from '../components/TestimonialSection';
import CTASection from '../components/CTASection';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <AppGallery />
      <FeaturesGrid />
      <IndustrySection />
      <AboutSection />
      <TestimonialSection />
      <CTASection />
    </div>
  );
};

export default Home;
