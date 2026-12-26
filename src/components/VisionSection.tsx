import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Building2, Clapperboard, Link } from "lucide-react";

const pillars = [
  { icon: Users, label: "High-quality creators" },
  { icon: Building2, label: "Serious brands" },
  { icon: Clapperboard, label: "Professional campaigns" },
  { icon: Link, label: "Long-term partnerships" },
];

const VisionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="our-work" ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Building the Future of{" "}
            <span className="gradient-text">Creator–Brand Partnerships</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-xl mx-auto">
            InfluenceOrbit is building a curated ecosystem to bring structure and professionalism to the creator economy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 * i }}
              className="glass-card p-6"
            >
              <div className="mx-auto w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <p.icon size={20} className="text-primary" />
              </div>
              <p className="text-sm font-medium">{p.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionSection;
