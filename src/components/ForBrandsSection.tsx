import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Search, ShieldCheck, LayoutList, DollarSign, MessageSquare, BarChart3 } from "lucide-react";

const benefits = [
  { icon: Search, text: "Find high-quality creators" },
  { icon: ShieldCheck, text: "Verify audience authenticity" },
  { icon: LayoutList, text: "Structure influencer campaigns" },
  { icon: DollarSign, text: "Optimize creator pricing" },
  { icon: MessageSquare, text: "Manage campaign communication" },
  { icon: BarChart3, text: "Track campaign performance" },
];

const ForBrandsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="for-brands" ref={ref} className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 order-2 lg:order-1"
          >
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="glass-card p-4 flex items-center gap-4"
              >
                <div className="p-2 rounded-lg bg-accent/10 shrink-0">
                  <b.icon size={18} className="text-accent" />
                </div>
                <p className="text-sm font-medium">{b.text}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-accent mb-4 block">For Brands</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Stop Wasting Budget on{" "}
              <span className="gradient-text">Random Influencers</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              InfluenceOrbit helps brands find, vet, and manage creator partnerships with a structured, results-driven approach. We operate as your external influencer marketing team.
            </p>

            <div className="glass-card p-6 glow-blue">
              <p className="text-sm text-muted-foreground mb-4">
                To start working with InfluenceOrbit, contact us directly.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-accent" />
                  <a href="mailto:Influenceorbit15@gmail.com" className="text-sm hover:text-accent transition-colors">
                    Influenceorbit15@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-accent" />
                  <a href="tel:7070538208" className="text-sm hover:text-accent transition-colors">
                    7070538208
                  </a>
                </div>
              </div>
              <a
                href="mailto:Influenceorbit15@gmail.com?subject=InfluenceOrbit%20Brand%20Partnership%20Inquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 transition-opacity"
              >
                <Mail size={14} />
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ForBrandsSection;
