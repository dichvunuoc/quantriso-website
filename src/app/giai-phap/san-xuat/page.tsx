import ChallengesSection from "@/components/giai-phap/san-xuat/ChallengesSection";
import ContactSection from "@/components/giai-phap/san-xuat/ContactSection";
import CTASection from "@/components/giai-phap/san-xuat/CTASection";
import CustomersSection from "@/components/giai-phap/san-xuat/CustomersSection";
import FeaturesSection from "@/components/giai-phap/san-xuat/FeaturesSection";
import HeroSection from "@/components/giai-phap/san-xuat/HeroSection";
import WhyChooseSection from "@/components/giai-phap/san-xuat/WhyChooseSection";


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
