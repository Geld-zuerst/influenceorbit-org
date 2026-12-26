import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, TrendingDown } from "lucide-react";

const creatorProblems = [
  "Low-paying collaborations",
  "Brands asking for free promotion",
  "Delayed payments",
  "Poor negotiation",
  "Unclear deliverables",
];

const brandProblems = [
  "Fake followers",
  "Inflated engagement",
  "Overpriced creators",
  "Missed campaign deadlines",
  "Poor ROI tracking",
];

const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 relative section-gradient">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Influencer Marketing Is <span className="gradient-text">Broken</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Both creators and brands face challenges that prevent successful partnerships.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-destructive/10">
                <TrendingDown size={20} className="text-destructive" />
              </div>
              <h3 className="text-xl font-semibold">Creators Struggle With</h3>
            </div>
            <ul className="space-y-3">
              {creatorProblems.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive/60 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-destructive/10">
                <AlertTriangle size={20} className="text-destructive" />
              </div>
              <h3 className="text-xl font-semibold">Brands Struggle With</h3>
            </div>
            <ul className="space-y-3">
              {brandProblems.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-destructive/60 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
