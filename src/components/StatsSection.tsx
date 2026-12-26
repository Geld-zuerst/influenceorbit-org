import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Users, Building2, TrendingUp, Award } from "lucide-react";

const stats = [
  { icon: Building2, value: 10, suffix: "+", label: "Brand Collabs" },
  { icon: Users, value: 100, suffix: "+", label: "Vetted Creators" },
  { icon: TrendingUp, value: 3, suffix: "x", label: "Avg. ROI Delivered" },
  { icon: Award, value: 95, suffix: "%", label: "Client Satisfaction" },
];

const AnimatedNumber = ({ target, suffix, inView }: { target: number; suffix: string; inView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-3xl sm:text-4xl font-bold gradient-text">
      {count}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient-bg opacity-50" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="rounded-2xl border border-border/50 bg-card/40 px-3 py-6 text-center backdrop-blur-sm"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                <stat.icon size={22} className="text-primary" />
              </div>
              <AnimatedNumber target={stat.value} suffix={stat.suffix} inView={isInView} />
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
