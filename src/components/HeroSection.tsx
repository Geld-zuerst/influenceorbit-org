import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users, Building2 } from "lucide-react";
import bannerImg from "@/assets/banner.png";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const HeroSection = () => {
  const scrollToForm = () => {
    document.getElementById("brand-lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient-bg pt-16">
      {/* Orbit rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="orbit-ring w-[500px] h-[500px] animate-orbit opacity-30" />
        <div className="orbit-ring w-[700px] h-[700px] animate-orbit opacity-20" style={{ animationDuration: "30s", animationDirection: "reverse" }} />
        <div className="orbit-ring w-[900px] h-[900px] animate-orbit opacity-10" style={{ animationDuration: "40s" }} />
      </div>

      {/* Floating dots */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-primary/60 animate-float" />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-accent/60 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full bg-primary/40 animate-float" style={{ animationDelay: "4s" }} />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
            >
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">Trusted by 50+ Brands & Creators</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6"
            >
              InfluenceOrbit is a creator-first influencer marketing agency that focuses on{" "}
              <span className="gradient-text">strategic, performance-driven collaborations.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-2xl"
            >
              We connect ambitious brands with vetted, high-quality creators — and manage your entire influencer campaign from discovery to ROI reporting.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm text-muted-foreground/70 mb-10 max-w-xl"
            >
              No more guesswork. No more wasted budgets. Just structured, results-driven influencer marketing.
            </motion.p>

            {/* Dual User Flow CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <button
                onClick={scrollToForm}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all glow-purple text-base"
              >
                <Building2 size={18} />
                Start a Campaign
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href={CREATOR_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-primary/40 bg-primary/5 text-foreground font-semibold hover:bg-primary/10 transition-all text-base"
              >
                <Users size={18} />
                Join Creator Network
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-6 justify-center lg:justify-start text-xs text-muted-foreground/60"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                No Upfront Fees
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Vetted Creators Only
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary" />
                ROI-Focused Campaigns
              </span>
            </motion.div>
          </div>

          {/* Right: Animated Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
              <img
                src={bannerImg}
                alt="InfluenceOrbit influencer marketing agency connecting brands with creators in India"
                loading="eager"
                className="relative rounded-2xl shadow-2xl border border-border/30 max-w-md w-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
