import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ForCreatorsBrandsSection from "@/components/ForCreatorsBrandsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CommissionSection from "@/components/CommissionSection";
import BrandLeadForm from "@/components/BrandLeadForm";
import VisionSection from "@/components/VisionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollProgress from "@/components/ScrollProgress";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ScrollProgress />
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <SolutionSection />
      <ForCreatorsBrandsSection />
      <HowItWorksSection />
      <CommissionSection />
      <BrandLeadForm />
      <VisionSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
