import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star } from "lucide-react";

const creatorTestimonials = [
  {
    quote: "InfluenceOrbit helped me land my first serious brand collaboration. Their team handled everything professionally and I could just focus on creating content.",
    author: "Content Creator",
    role: "Instagram & YouTube Creator",
  },
  {
    quote: "Before InfluenceOrbit, I used to spend hours pitching brands with no response. Now I get quality brand deals consistently without the hustle.",
    author: "Lifestyle Creator",
    role: "Instagram Creator, 50K+ Followers",
  },
  {
    quote: "The team negotiated a deal that was 3x what I would have asked for myself. They truly understand a creator's worth.",
    author: "Tech Reviewer",
    role: "YouTube Creator, 120K+ Subscribers",
  },
  {
    quote: "I was skeptical at first, but InfluenceOrbit connected me with brands that perfectly matched my audience. The results speak for themselves.",
    author: "Fashion Influencer",
    role: "Instagram Creator, 80K+ Followers",
  },
];

const brandTestimonials = [
  {
    quote: "Our influencer campaigns finally have structure and measurable results. InfluenceOrbit brought the professionalism we were looking for.",
    author: "Brand Marketing Lead",
    role: "D2C Brand Partner",
  },
  {
    quote: "We struggled with fake followers and overpriced creators. InfluenceOrbit's vetting process saved us time and budget on every campaign.",
    author: "Growth Manager",
    role: "E-commerce Brand Partner",
  },
  {
    quote: "The ROI on our influencer campaigns improved by 4x after switching to InfluenceOrbit. Their creator matching is spot on.",
    author: "Digital Marketing Head",
    role: "Fashion Brand Partner",
  },
  {
    quote: "No more back-and-forth with unreliable influencers. InfluenceOrbit handles everything — from outreach to final deliverables.",
    author: "Startup Founder",
    role: "Health & Wellness Brand",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"creators" | "brands">("creators");

  const testimonials = activeTab === "creators" ? creatorTestimonials : brandTestimonials;

  return (
    <section ref={ref} className="py-24">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            What People <span className="gradient-text">Say</span>
          </h2>

          <div className="inline-flex rounded-lg border border-border bg-secondary/50 p-1">
            <button
              onClick={() => setActiveTab("creators")}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === "creators"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Creators
            </button>
            <button
              onClick={() => setActiveTab("brands")}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === "brands"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Brands
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={`${activeTab}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="glass-card p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/90 mb-6 leading-relaxed">"{t.quote}"</p>
              <div>
                <p className="font-medium text-sm">{t.author}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
