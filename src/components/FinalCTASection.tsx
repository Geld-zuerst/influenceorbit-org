import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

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
            Whether you're a creator looking for brand deals or a brand seeking structured influencer campaigns — we've got you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              href="mailto:Influenceorbit15@gmail.com?subject=InfluenceOrbit%20Brand%20Partnership%20Inquiry&body=Hi%20InfluenceOrbit%20Team%2C%0A%0AI%20am%20interested%20in%20partnering%20with%20you%20for%20influencer%20marketing.%0A%0APlease%20share%20more%20details.%0A%0ARegards"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-accent/50 text-foreground font-medium transition-colors"
            >
              Partner as Brand
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
