import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ForCreatorsSection from "@/components/ForCreatorsSection";
import ForBrandsSection from "@/components/ForBrandsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CommissionSection from "@/components/CommissionSection";
import VisionSection from "@/components/VisionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ForCreatorsSection />
      <ForBrandsSection />
      <HowItWorksSection />
      <CommissionSection />
      <VisionSection />
      <TestimonialsSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default Index;
