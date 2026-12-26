import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const links = [
  ["Home", "top"],
  ["About", "about"],
  ["Services", "services"],
  ["Our Work", "our-work"],
  ["Creator Network", "creator-network"],
  ["Contact", "brand-lead-form"],
] as const;

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMobileOpen(false);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto flex h-20 items-center justify-between px-5 md:px-10">
          <button onClick={() => scrollTo("top")} className="flex items-center gap-3" aria-label="InfluenceOrbit home">
            <span className="grid h-8 w-8 grid-cols-2 gap-0.5" aria-hidden="true">
              <span className="border border-foreground" />
              <span className="border border-foreground" />
              <span className="border border-foreground" />
              <span className="rotate-45 border border-foreground" />
            </span>
            <span className="text-sm font-black tracking-[-0.04em]">INFLUENCEORBIT</span>
          </button>
          <button
            onClick={() => setMobileOpen(true)}
            className="text-xs font-bold tracking-[0.22em]"
            aria-expanded={mobileOpen}
          >
            MENU
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-[#080808] text-[#F9F5EB]"
          >
            <div className="flex h-20 items-center justify-between px-5 md:px-10">
              <span className="text-sm font-black tracking-[-0.04em]">INFLUENCEORBIT</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
                <X />
              </button>
            </div>
            <div className="flex h-[calc(100%-5rem)] flex-col justify-center px-5 md:px-10">
              {links.map(([label, id], index) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + index * 0.06 }}
                  onClick={() => scrollTo(id)}
                  className="border-b border-[#F9F5EB]/20 py-3 text-left font-[Instrument_Serif] text-5xl leading-none md:text-7xl"
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
