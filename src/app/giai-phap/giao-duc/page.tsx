import ChallengesSection from "@/components/giai-phap/giao-duc/ChallengesSection";
import ContactSection from "@/components/giai-phap/giao-duc/ContactSection";
import CTASection from "@/components/giai-phap/giao-duc/CTASection";
import CustomersSection from "@/components/giai-phap/giao-duc/CustomersSection";
import FeaturesSection from "@/components/giai-phap/giao-duc/FeaturesSection";
import HeroSection from "@/components/giai-phap/giao-duc/HeroSection";
import WhyChooseSection from "@/components/giai-phap/giao-duc/WhyChooseSection";


const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ChallengesSection />
      <FeaturesSection />
      <CTASection />
      <WhyChooseSection />
      <CustomersSection />
      <ContactSection />
    </div>
  );
};

export default Index;
