import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ShieldCheck, Megaphone, HandCoins, LayoutList, MessageSquare, CreditCard, BarChart3, ArrowRight } from "lucide-react";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const features = [
  { icon: Search, label: "Strategic Creator Discovery" },
  { icon: ShieldCheck, label: "Audience Authenticity Verification" },
  { icon: Megaphone, label: "Professional Pitching" },
  { icon: HandCoins, label: "Pricing Negotiation" },
  { icon: LayoutList, label: "Campaign Structuring" },
  { icon: MessageSquare, label: "Communication Management" },
  { icon: CreditCard, label: "Payment Coordination" },
  { icon: BarChart3, label: "Performance Tracking" },
];

const SolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How InfluenceOrbit <span className="gradient-text">Fixes This</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We act as your professional influencer marketing partner — managing every step of the process.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="gradient-border p-5 text-center group hover:glow-purple transition-shadow duration-500"
            >
              <div className="mx-auto w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                <f.icon size={20} className="text-primary" />
              </div>
              <p className="text-sm font-medium">{f.label}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => document.getElementById("brand-lead-form")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all"
          >
            Start Influencer Campaign
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href={CREATOR_FORM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-primary/50 text-foreground font-medium transition-colors"
          >
            Join Creator Network
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionSection;
