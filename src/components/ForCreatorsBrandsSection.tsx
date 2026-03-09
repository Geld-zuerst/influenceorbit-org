import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowRight, Rocket, Target, DollarSign, MessageCircle, Handshake,
  Mail, Search, ShieldCheck, LayoutList, MessageSquare, BarChart3,
  CreditCard, Clock, CheckCircle, Users, TrendingUp, Eye
} from "lucide-react";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const creatorBenefits = [
  { icon: Target, text: "Identify brand opportunities aligned with your niche" },
  { icon: Rocket, text: "Professionally pitch your profile to relevant brands" },
  { icon: DollarSign, text: "Negotiate better pricing on your behalf" },
  { icon: Clock, text: "Finalize deliverables and timelines" },
  { icon: MessageCircle, text: "Manage all campaign communication" },
  { icon: CreditCard, text: "Ensure smooth payment coordination" },
  { icon: Handshake, text: "Build long-term brand relationships" },
];

const creatorWhoShouldJoin = [
  { icon: CheckCircle, text: "Consistent with content" },
  { icon: TrendingUp, text: "Serious about growth" },
  { icon: MessageSquare, text: "Professional in communication" },
  { icon: Handshake, text: "Focused on long-term partnerships" },
];

const brandServices = [
  { icon: Search, text: "Strategic creator matching aligned with brand niche" },
  { icon: Eye, text: "Deep vetting — analyze engagement quality & audience authenticity" },
  { icon: DollarSign, text: "Professional negotiation for optimized pricing" },
  { icon: LayoutList, text: "Campaign structuring — timelines, deliverables & workflows" },
  { icon: MessageSquare, text: "Complete communication handling with creators" },
  { icon: BarChart3, text: "Performance tracking & structured reporting" },
];

const brandBestWith = [
  { icon: Users, text: "Want audience-aligned creator partnerships" },
  { icon: TrendingUp, text: "Need measurable campaign results" },
  { icon: Handshake, text: "Value long-term creator relationships" },
  { icon: CheckCircle, text: "Expect professional campaign execution" },
];

const ForCreatorsBrandsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"creators" | "brands">("creators");

  const isCreators = activeTab === "creators";

  return (
    <section id="for-creators-brands" ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-6xl">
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

        {/* Creator Tab */}
        {isCreators && (
          <motion.div
            key="creators"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Intro */}
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                Creators Should Focus on{" "}
                <span className="gradient-text">Creating</span> — Not Chasing Brands
              </h3>
              <p className="text-muted-foreground">
                We act as your dedicated partnership team — handling pitching, negotiations, pricing, brand communication, and coordination. Because creators shouldn't chase brands. Brands should value creators.
              </p>
            </div>

            {/* Two columns: What We Do + Who Should Join */}
            <div className="grid lg:grid-cols-2 gap-8 mb-10">
              {/* Left: What We Do */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Rocket size={18} className="text-primary" />
                  What We Do For You
                </h4>
                <div className="space-y-3">
                  {creatorBenefits.map((b, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 * i }}
                      className="glass-card p-4 flex items-center gap-4"
                    >
                      <div className="p-2 rounded-lg shrink-0 bg-primary/10">
                        <b.icon size={18} className="text-primary" />
                      </div>
                      <p className="text-sm font-medium">{b.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: Who Should Join */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users size={18} className="text-primary" />
                  Who Should Join?
                </h4>
                <div className="glass-card p-6 mb-4">
                  <p className="text-muted-foreground text-sm mb-5">
                    We're looking for creators who are serious about growth. Follower count matters — but <span className="text-foreground font-medium">engagement, authenticity, and content quality</span> matter more.
                  </p>
                  <div className="space-y-3">
                    {creatorWhoShouldJoin.map((b, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <b.icon size={16} className="text-primary shrink-0" />
                        <p className="text-sm font-medium">{b.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">How It Works</p>
                  <ol className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2"><span className="text-primary font-bold">1.</span> You apply to join</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">2.</span> We review your profile</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">3.</span> We match you with brands</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">4.</span> We handle outreach & negotiation</li>
                    <li className="flex gap-2"><span className="text-primary font-bold">5.</span> You create — we manage the rest</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a
                href={CREATOR_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-purple"
              >
                Apply to Join Creator Network
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        )}

        {/* Brand Tab */}
        {!isCreators && (
          <motion.div
            key="brands"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Intro */}
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                Stop Wasting Budget on{" "}
                <span className="gradient-text">Random Influencers</span>
              </h3>
              <p className="text-muted-foreground">
                Start building structured creator partnerships that drive real growth. InfluenceOrbit is your dedicated influencer marketing partner — managing everything from creator discovery to negotiation, execution, and reporting.
              </p>
            </div>

            {/* Two columns: What We Do + We Work Best With */}
            <div className="grid lg:grid-cols-2 gap-8 mb-10">
              {/* Left: What We Do */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 size={18} className="text-accent" />
                  What We Do For Brands
                </h4>
                <div className="space-y-3">
                  {brandServices.map((b, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.05 * i }}
                      className="glass-card p-4 flex items-center gap-4"
                    >
                      <div className="p-2 rounded-lg shrink-0 bg-accent/10">
                        <b.icon size={18} className="text-accent" />
                      </div>
                      <p className="text-sm font-medium">{b.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right: We Work Best With + Pain Points */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target size={18} className="text-accent" />
                  We Work Best With Brands That
                </h4>
                <div className="glass-card p-6 mb-4">
                  <div className="space-y-3">
                    {brandBestWith.map((b, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <b.icon size={16} className="text-accent shrink-0" />
                        <p className="text-sm font-medium">{b.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6 mb-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Our Approach Is Different</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    We don't just send you a list of influencers. We build partnerships focused on:
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Conversions & measurable business growth</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Brand authority & consumer trust</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Professional, structured campaigns</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      <span>Sustainable, long-term creator visibility</span>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Transparent Pricing</p>
                  <p className="text-sm text-muted-foreground">
                    No hidden charges. No upfront fees. Structured campaign management with clear budget breakdown and optimized creator pricing.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <a
                href="mailto:Influenceorbit15@gmail.com?subject=InfluenceOrbit%20Brand%20Partnership%20Inquiry&body=Hi%20InfluenceOrbit%20Team%2C%0A%0AI%20am%20interested%20in%20partnering%20with%20you%20for%20influencer%20marketing.%0A%0APlease%20share%20more%20details.%0A%0ARegards"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-all glow-blue"
              >
                <Mail size={16} />
                Work With Us
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ForCreatorsBrandsSection;
