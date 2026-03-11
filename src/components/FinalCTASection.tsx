import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Users, Building2 } from "lucide-react";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const FinalCTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Build Real{" "}
            <span className="gradient-text">Creator Partnerships?</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            Whether you're a brand looking for structured campaigns or a creator ready for premium collaborations — let's get started.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("brand-lead-form")?.scrollIntoView({ behavior: "smooth" })}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all glow-purple"
            >
              <Building2 size={16} />
              Start a Campaign
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={CREATOR_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-primary/40 bg-primary/5 text-foreground font-semibold hover:bg-primary/10 transition-all"
            >
              <Users size={16} />
              Join Creator Network
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
