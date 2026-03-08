import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, ShieldCheck, Megaphone, HandCoins, LayoutList, MessageSquare, CreditCard, BarChart3 } from "lucide-react";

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
    <section ref={ref} className="py-24">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
      </div>
    </section>
  );
};

export default SolutionSection;
