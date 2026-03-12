import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Rocket } from "lucide-react";
import logo from "@/assets/logo.jpg";
import StrategyCallDialog from "@/components/StrategyCallDialog";

const CREATOR_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc7iPIyMFIlg9_ArSYRqzfkV0cefoaxceIxKYDMHLb8vDf8uQ/viewform?usp=dialog";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="InfluenceOrbit" className="h-9 w-9 rounded-lg object-cover" />
          <span className="text-xl font-bold tracking-tight">
            <span className="gradient-text">Influence</span>
            <span className="text-foreground">Orbit</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollTo("for-creators-brands")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            For Creators
          </button>
          <button onClick={() => scrollTo("for-creators-brands")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            For Brands
          </button>
          <button onClick={() => scrollTo("how-it-works")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            How It Works
          </button>
          <a
            href={CREATOR_FORM}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-medium rounded-lg border border-border hover:border-primary/50 text-foreground transition-colors"
          >
            Join as Creator
          </a>
          {/* Sticky CTA */}
          <button
            onClick={() => scrollTo("brand-lead-form")}
            className="px-4 py-2 text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity flex items-center gap-2 glow-purple"
          >
            <Rocket size={14} />
            Book Strategy Call
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border/50"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              <button onClick={() => scrollTo("for-creators-brands")} className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors">
                For Creators
              </button>
              <button onClick={() => scrollTo("for-creators-brands")} className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors">
                For Brands
              </button>
              <button onClick={() => scrollTo("how-it-works")} className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </button>
              <a
                href={CREATOR_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-medium rounded-lg border border-border text-center hover:border-primary/50 transition-colors"
              >
                Join as Creator
              </a>
              <button
                onClick={() => scrollTo("brand-lead-form")}
                className="px-4 py-2.5 text-sm font-semibold rounded-lg bg-primary text-primary-foreground text-center hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Rocket size={14} />
                Book Strategy Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
