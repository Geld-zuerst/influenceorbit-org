import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What does InfluenceOrbit do exactly?",
    a: "We are a full-service influencer marketing agency. We handle everything — from finding the right creators for your brand, negotiating pricing, structuring campaigns, managing communication, to delivering performance reports. Think of us as your in-house influencer marketing team.",
  },
  {
    q: "Is there any upfront fee or registration cost?",
    a: "No. There are absolutely no upfront fees, no registration charges, and no hidden costs. We operate on a transparent 10% commission model — we only earn when a deal is successfully executed.",
  },
  {
    q: "How do you select creators for a brand campaign?",
    a: "We don't just look at follower counts. We analyze engagement rates, audience demographics, content quality, brand alignment, and past collaboration performance to shortlist the best creators for each campaign.",
  },
  {
    q: "I'm a creator — how do I join InfluenceOrbit?",
    a: "Simply fill out our Creator Application Form. Our team reviews every profile within 48 hours. We look for consistent content, genuine engagement, and a professional approach — not just high follower counts.",
  },
  {
    q: "What kind of brands do you work with?",
    a: "We work with D2C brands, startups, e-commerce companies, and established businesses across categories like fashion, beauty, food, tech, fitness, and lifestyle. If you have a product or service, we can build the right creator strategy for you.",
  },
  {
    q: "How quickly can a campaign go live?",
    a: "Typically within 5–7 business days from initial consultation. We provide a curated creator shortlist within 48 hours, and once approved, campaign execution begins immediately.",
  },
  {
    q: "Do you guarantee results?",
    a: "While we can't guarantee specific sales numbers (no honest agency can), we guarantee professional execution, vetted creators, transparent reporting, and optimized campaigns designed for maximum ROI.",
  },
  {
    q: "Can I choose which creators to work with?",
    a: "Absolutely! We provide a curated shortlist with detailed analytics, but the final decision always rests with you. We recommend, you decide.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 section-gradient" id="faq">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Everything you need to know about working with InfluenceOrbit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass-card px-6 border-border/50 rounded-xl overflow-hidden"
              >
                <AccordionTrigger className="text-sm font-medium text-left hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
