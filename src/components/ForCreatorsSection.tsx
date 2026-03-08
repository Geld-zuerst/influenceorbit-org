import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Rocket, Target, DollarSign, MessageCircle, Handshake } from "lucide-react";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const benefits = [
  { icon: Target, text: "Find relevant brand opportunities" },
  { icon: Rocket, text: "Pitch your profiles professionally" },
  { icon: DollarSign, text: "Negotiate better pricing" },
  { icon: MessageCircle, text: "Manage brand communication" },
  { icon: Handshake, text: "Secure long-term partnerships" },
];

const ForCreatorsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="for-creators" ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4 block">For Creators</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Creators Should Focus on{" "}
              <span className="gradient-text">Creating</span> — Not Chasing Brands
            </h2>
            <p className="text-muted-foreground mb-8">
              InfluenceOrbit works as your dedicated partnership team. We handle brand outreach, negotiations, and campaign management so you can focus on what you do best — creating impactful content.
            </p>
            <a
              href={CREATOR_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-purple"
            >
              Apply to Join Creator Network
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="glass-card p-4 flex items-center gap-4"
              >
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <b.icon size={18} className="text-primary" />
                </div>
                <p className="text-sm font-medium">{b.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ForCreatorsSection;
