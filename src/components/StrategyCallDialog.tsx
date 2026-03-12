import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Send, CheckCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919876543210"; // UPDATE with actual number

const campaignGoals = [
  "Brand Awareness",
  "Product Launch",
  "Lead Generation",
  "Sales / Conversions",
  "Content Creation",
];

const budgetRanges = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹5,00,000",
  "₹5,00,000+",
];

interface StrategyCallDialogProps {
  children: React.ReactNode;
}

const StrategyCallDialog = ({ children }: StrategyCallDialogProps) => {
  const [open, setOpen] = useState(false);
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

    const text = `*New Campaign Inquiry* 🚀\n\n*Brand:* ${formData.brandName}\n*Email:* ${formData.email}\n*Goal:* ${formData.campaignGoal}\n*Budget:* ${formData.budgetRange}\n*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({ brandName: "", email: "", campaignGoal: "", budgetRange: "", message: "" });
  };

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) resetForm();
  };

  const inputClass = "w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {submitted ? (
          <div className="text-center py-6">
            <CheckCircle size={48} className="text-primary mx-auto mb-4" />
            <DialogHeader>
              <DialogTitle className="text-center">Thank You!</DialogTitle>
              <DialogDescription className="text-center">
                WhatsApp pe message open ho gaya hoga. Send karo aur humari team 24 hours mein reply karegi.
              </DialogDescription>
            </DialogHeader>
            <button onClick={resetForm} className="text-sm text-primary hover:underline mt-4">
              Submit another inquiry
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Book a Free Strategy Call</DialogTitle>
              <DialogDescription>
                Apne campaign ki details bharo — hum WhatsApp pe turant connect karenge.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div>
                <label htmlFor="brandName" className="text-sm font-medium mb-1.5 block">Brand Name *</label>
                <input type="text" id="brandName" name="brandName" required value={formData.brandName} onChange={handleChange} placeholder="Your brand name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email *</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="campaignGoal" className="text-sm font-medium mb-1.5 block">Campaign Goal *</label>
                <select id="campaignGoal" name="campaignGoal" required value={formData.campaignGoal} onChange={handleChange} className={inputClass}>
                  <option value="" disabled>Select goal</option>
                  {campaignGoals.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="budgetRange" className="text-sm font-medium mb-1.5 block">Budget Range *</label>
                <select id="budgetRange" name="budgetRange" required value={formData.budgetRange} onChange={handleChange} className={inputClass}>
                  <option value="" disabled>Select budget</option>
                  {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message *</label>
                <textarea id="message" name="message" required rows={3} value={formData.message} onChange={handleChange} placeholder="Campaign details..." className={`${inputClass} resize-none`} />
              </div>
              <button type="submit" className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2">
                <Send size={16} />
                Send via WhatsApp
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StrategyCallDialog;
