import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle, Building2 } from "lucide-react";

const budgetRanges = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet",
];

const campaignGoals = [
  "Brand Awareness",
  "Product Launch",
  "Lead Generation",
  "Sales / Conversions",
  "Content Creation",
  "Other",
];

const BrandLeadForm = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    brandName: "",
    email: "",
    campaignGoal: "",
    budgetRange: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`Campaign Inquiry from ${formData.brandName}`);
    const body = encodeURIComponent(
      `Brand Name: ${formData.brandName}\nEmail: ${formData.email}\nCampaign Goal: ${formData.campaignGoal}\nBudget Range: ${formData.budgetRange}\n\nMessage:\n${formData.message}`
    );
    
    window.open(`mailto:Influenceorbit15@gmail.com?subject=${subject}&body=${body}`, "_self");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="brand-lead-form" ref={ref} className="py-24 section-gradient">
        <div className="container mx-auto px-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-12 text-center glow-purple"
          >
            <CheckCircle size={48} className="text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
            <p className="text-muted-foreground mb-6">
              Your email client should have opened with your campaign details. Send it and our team will get back to you within 24 hours.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFormData({ brandName: "", email: "", campaignGoal: "", budgetRange: "", message: "" }); }}
              className="text-sm text-primary hover:underline"
            >
              Submit another inquiry
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="brand-lead-form" ref={ref} className="py-24 section-gradient">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-4 block">For Brands</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Book a Free{" "}
              <span className="gradient-text">Strategy Call</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Tell us about your brand and campaign goals. Our team will create a custom influencer strategy — no commitments, no upfront fees.
            </p>

            <div className="space-y-4">
              {[
                "Custom creator shortlist within 48 hours",
                "Full campaign structuring & pricing",
                "Dedicated campaign manager",
                "Performance tracking & reporting",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={16} className="text-primary shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Building2 size={18} className="text-primary" />
                <h3 className="font-semibold">Start Your Campaign</h3>
              </div>

              <div>
                <label htmlFor="brandName" className="text-sm font-medium mb-1.5 block">Brand Name *</label>
                <input
                  type="text"
                  id="brandName"
                  name="brandName"
                  required
                  maxLength={100}
                  value={formData.brandName}
                  onChange={handleChange}
                  placeholder="Your brand or company name"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  maxLength={255}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label htmlFor="campaignGoal" className="text-sm font-medium mb-1.5 block">Campaign Goal *</label>
                <select
                  id="campaignGoal"
                  name="campaignGoal"
                  required
                  value={formData.campaignGoal}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="" disabled>Select your campaign goal</option>
                  {campaignGoals.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budgetRange" className="text-sm font-medium mb-1.5 block">Budget Range *</label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  required
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="" disabled>Select your budget range</option>
                  {budgetRanges.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Additional Details</label>
                <textarea
                  id="message"
                  name="message"
                  maxLength={1000}
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your campaign requirements..."
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2 glow-purple"
              >
                <Send size={16} />
                Book Free Strategy Call
              </button>

              <p className="text-xs text-muted-foreground/60 text-center">
                No upfront fees. No commitments. We'll respond within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandLeadForm;
