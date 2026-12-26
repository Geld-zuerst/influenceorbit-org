import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Send, CheckCircle } from "lucide-react";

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Campaign inquiry from ${formData.brandName}`);
    const body = encodeURIComponent(`Brand: ${formData.brandName}\nEmail: ${formData.email}\nGoal: ${formData.campaignGoal}\nBudget: ${formData.budgetRange}\nMessage: ${formData.message}`);
    window.location.href = `mailto:Influenceorbit15@gmail.com?subject=${subject}&body=${body}`;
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
                Your email application should open with the inquiry ready to send.
              </DialogDescription>
            </DialogHeader>
            <button onClick={resetForm} className="text-sm text-primary hover:underline mt-4">
              Submit another inquiry
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Start Your Campaign</DialogTitle>
              <DialogDescription>
                Share your campaign details — we’ll continue the conversation by email.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div>
                <label htmlFor="brandName" className="text-sm font-medium mb-1.5 block">Brand Name *</label>
                <input type="text" id="brandName" name="brandName" required value={formData.brandName} onChange={handleChange} placeholder="Your brand or company name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email *</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="you@company.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="campaignGoal" className="text-sm font-medium mb-1.5 block">Campaign Goal *</label>
                <input type="text" id="campaignGoal" name="campaignGoal" required value={formData.campaignGoal} onChange={handleChange} placeholder="e.g. Brand Awareness, Product Launch, Sales" className={inputClass} />
              </div>
              <div>
                <label htmlFor="budgetRange" className="text-sm font-medium mb-1.5 block">Budget Range *</label>
                <input type="text" id="budgetRange" name="budgetRange" required value={formData.budgetRange} onChange={handleChange} placeholder="e.g. ₹50,000 – ₹1,00,000" className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message *</label>
                <textarea id="message" name="message" required rows={3} value={formData.message} onChange={handleChange} placeholder="Tell us about your campaign requirements..." className={`${inputClass} resize-none`} />
              </div>
              <button type="submit" className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-2">
                <Send size={16} />
                Send by Email
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StrategyCallDialog;
