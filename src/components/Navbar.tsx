import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.jpg";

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
          <button onClick={() => scrollTo("faq")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            FAQ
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
              <button onClick={() => scrollTo("faq")} className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
