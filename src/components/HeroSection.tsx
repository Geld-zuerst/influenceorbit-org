import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const HeroSection = () => {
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

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
        >
          <Sparkles size={14} className="text-primary" />
          <span className="text-xs font-medium text-primary">Influencer Marketing, Reimagined</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6"
        >
          Strategic Influencer Marketing for{" "}
          <span className="gradient-text">Brands & Creators</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto"
        >
          Connecting ambitious brands with high-quality creators to build powerful partnerships and drive real growth.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm text-muted-foreground/70 mb-10 max-w-xl mx-auto"
        >
          InfluenceOrbit acts as a professional influencer partnership team — handling creator discovery, brand pitching, negotiation, campaign structuring, and communication.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={CREATOR_FORM}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-purple"
          >
            Join as Creator
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="mailto:Influenceorbit15@gmail.com?subject=InfluenceOrbit%20Partnership%20Inquiry&body=Hi%20InfluenceOrbit%20Team%2C%0A%0AI%20am%20interested%20in%20working%20with%20you.%0A%0APlease%20share%20more%20details.%0A%0ARegards"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-primary/50 text-foreground font-medium transition-colors"
          >
            Work With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
