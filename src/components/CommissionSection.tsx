import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2 } from "lucide-react";

const CommissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 text-center glow-purple"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Transparent <span className="gradient-text">Commission Model</span>
          </h2>
          <p className="text-muted-foreground mb-8">
            InfluenceOrbit operates on a transparent commission structure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {["No registration fees", "No upfront charges", "No hidden deductions"].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-primary shrink-0" />
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div className="inline-block px-6 py-3 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-2xl font-bold gradient-text">10% Commission</p>
            <p className="text-xs text-muted-foreground mt-1">Only on deals secured through InfluenceOrbit</p>
          </div>
          <p className="text-sm text-muted-foreground mt-6 italic">
            "We grow when you grow."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CommissionSection;
