import HeroSection from "@/components/giai-phap/truong-hoc/HeroSection";
import ProblemSolutionSection from "@/components/giai-phap/truong-hoc/ProblemSolutionSection";
import EcosystemSection from "@/components/giai-phap/truong-hoc/EcosystemSection";
import ILabSection from "@/components/giai-phap/truong-hoc/ILabSection";
import IClassSection from "@/components/giai-phap/truong-hoc/IClassSection";
import BenefitsSection from "@/components/giai-phap/truong-hoc/BenefitsSection";
import GallerySection from "@/components/giai-phap/truong-hoc/GallerySection";
import CTASection from "@/components/giai-phap/truong-hoc/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemSolutionSection />
      <EcosystemSection />
      <ILabSection />
      <IClassSection />
      <BenefitsSection />
      <GallerySection />
      <CTASection />
    </div>
  );
};

export default Index;