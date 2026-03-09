import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Rocket, Target, DollarSign, MessageCircle, Handshake, Mail, Search, ShieldCheck, LayoutList, MessageSquare, BarChart3 } from "lucide-react";
import creatorsVisual from "@/assets/creators-visual.png";
import brandsVisual from "@/assets/brands-visual.png";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const creatorBenefits = [
  { icon: Target, text: "Find relevant brand opportunities" },
  { icon: Rocket, text: "Pitch your profiles professionally" },
  { icon: DollarSign, text: "Negotiate better pricing" },
  { icon: MessageCircle, text: "Manage brand communication" },
  { icon: Handshake, text: "Secure long-term partnerships" },
];

const brandBenefits = [
  { icon: Search, text: "Find high-quality creators" },
  { icon: ShieldCheck, text: "Verify audience authenticity" },
  { icon: LayoutList, text: "Structure influencer campaigns" },
  { icon: DollarSign, text: "Optimize creator pricing" },
  { icon: MessageSquare, text: "Manage campaign communication" },
  { icon: BarChart3, text: "Track campaign performance" },
];

const ForCreatorsBrandsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"creators" | "brands">("creators");

  const isCreators = activeTab === "creators";
  const benefits = isCreators ? creatorBenefits : brandBenefits;

  return (
    <section id="for-creators-brands" ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            How We Help <span className="gradient-text">You Grow</span>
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
              For Creators
            </button>
            <button
              onClick={() => setActiveTab("brands")}
              className={`px-5 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === "brands"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              For Brands
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text + CTA */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4 block">
              {isCreators ? "For Creators" : "For Brands"}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
              {isCreators ? (
                <>Creators Should Focus on{" "}<span className="gradient-text">Creating</span> — Not Chasing Brands</>
              ) : (
                <>Stop Wasting Budget on{" "}<span className="gradient-text">Random Influencers</span></>
              )}
            </h3>
            <p className="text-muted-foreground mb-8">
              {isCreators
                ? "InfluenceOrbit works as your dedicated partnership team. We handle brand outreach, negotiations, and campaign management so you can focus on what you do best — creating impactful content."
                : "InfluenceOrbit helps brands find, vet, and manage creator partnerships with a structured, results-driven approach. We operate as your external influencer marketing team."}
            </p>

            {isCreators ? (
              <a
                href={CREATOR_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-purple"
              >
                Apply to Join Creator Network
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            ) : (
              <a
                href="mailto:Influenceorbit15@gmail.com?subject=InfluenceOrbit%20Brand%20Partnership%20Inquiry&body=Hi%20InfluenceOrbit%20Team%2C%0A%0AI%20am%20interested%20in%20partnering%20with%20you%20for%20influencer%20marketing.%0A%0APlease%20share%20more%20details.%0A%0ARegards"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-all glow-blue"
              >
                <Mail size={16} />
                Work With Us
              </a>
            )}
          </motion.div>

          {/* Benefits list + Image */}
          <motion.div
            key={`benefits-${activeTab}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="rounded-xl overflow-hidden mb-6 border border-border/30">
              <img
                src={isCreators ? creatorsVisual : brandsVisual}
                alt={isCreators ? "Creator tools illustration" : "Brand analytics illustration"}
                className="w-full h-48 object-cover"
              />
            </div>
            {benefits.map((b, i) => (
              <motion.div
                key={`${activeTab}-${i}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * i }}
                className="glass-card p-4 flex items-center gap-4"
              >
                <div className={`p-2 rounded-lg shrink-0 ${isCreators ? "bg-primary/10" : "bg-accent/10"}`}>
                  <b.icon size={18} className={isCreators ? "text-primary" : "text-accent"} />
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

export default ForCreatorsBrandsSection;
