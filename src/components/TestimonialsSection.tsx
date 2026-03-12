import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star } from "lucide-react";

const creatorTestimonials = [
  {
    quote: "Pehle brands ko pitch karna bohot stressful tha, ab InfluenceOrbit se directly quality deals milti hain. Maine 2 months mein 3 paid collaborations kiye!",
    author: "Ananya Sharma",
    role: "Lifestyle & Fashion Creator, 65K Followers",
  },
  {
    quote: "InfluenceOrbit ki team ne meri first brand deal negotiate ki jo meri expectation se kaafi zyada thi. Creators ke liye genuinely helpful platform hai.",
    author: "Rohit Verma",
    role: "Tech & Gadget Reviewer, 1.2L Subscribers",
  },
  {
    quote: "As a small creator, I never thought brands would approach me. InfluenceOrbit matched me with 2 skincare brands within my first week!",
    author: "Priya Patel",
    role: "Beauty & Skincare Creator, 28K Followers",
  },
  {
    quote: "Content creation pe focus karna tha, baaki sab — negotiation, contracts, payments — InfluenceOrbit handle karta hai. Best decision joining them.",
    author: "Karan Mehta",
    role: "Fitness & Health Creator, 90K Followers",
  },
];

const brandTestimonials = [
  {
    quote: "Humne pehle directly influencers se deal kiya — fake followers, late deliveries. InfluenceOrbit ke through sab verified aur professional tha. Campaign ROI 3x improve hua.",
    author: "Sneha Agarwal",
    role: "Marketing Head, FreshBasket (D2C Food Brand)",
  },
  {
    quote: "We launched our new collection with 8 creators via InfluenceOrbit. The content quality and reach exceeded our expectations — all within our budget.",
    author: "Arjun Kapoor",
    role: "Co-Founder, UrbanStitch (Fashion Startup)",
  },
  {
    quote: "InfluenceOrbit gave us a dedicated campaign manager who handled everything end-to-end. It felt like having an in-house influencer marketing team.",
    author: "Meera Joshi",
    role: "Brand Manager, GlowNaturals (Skincare)",
  },
  {
    quote: "Pehle hum 2 weeks lagate the sahi influencer dhundhne mein. Ab InfluenceOrbit 48 hours mein curated list deta hai with proper analytics. Game changer!",
    author: "Vikram Singh",
    role: "Growth Lead, FitFuel (Health & Wellness)",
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
