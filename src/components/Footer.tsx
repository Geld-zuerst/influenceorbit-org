import { ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="overflow-hidden bg-[#080808] text-[#F9F5EB]">
    <div className="grid gap-12 px-5 py-16 md:grid-cols-[1fr_1fr_1fr] md:px-10">
      <div>
        <p className="text-sm font-black tracking-[-0.04em]">INFLUENCEORBIT</p>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F9F5EB]/60">
          A strategic creative agency connecting brands and creators to build lasting cultural impact.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-8 text-sm">
        <div className="space-y-3">
          <p className="mb-5 text-[10px] tracking-[0.2em] text-[#F9F5EB]/50">EXPLORE</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="block">Home</button>
          <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className="block">About</button>
          <button onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })} className="block">Services</button>
        </div>
        <div className="space-y-3">
          <p className="mb-5 text-[10px] tracking-[0.2em] text-[#F9F5EB]/50">CONNECT</p>
          <a href="https://www.instagram.com/influence0rbit?igsh=MW5iN3Q4d2J5MnJnag==" target="_blank" rel="noreferrer" className="block">Instagram</a>
          <a href="#" className="block">LinkedIn</a>
          <a href="mailto:Influenceorbit15@gmail.com" className="flex items-center gap-1">Email <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <a href="mailto:Influenceorbit15@gmail.com" className="font-[Instrument_Serif] text-4xl leading-none md:text-right">
        Let’s create
        <br />
        something.
      </a>
    </div>
    <div className="px-5 pb-3 md:px-10">
      <p className="whitespace-nowrap text-center font-display text-[12.2vw] font-black leading-[0.72] tracking-[-0.075em] text-[#F9F5EB]">
        INFLUENCEORBIT
      </p>
      <div className="mt-8 flex justify-between border-t border-[#F9F5EB]/20 pt-4 text-[9px] tracking-[0.16em] text-[#F9F5EB]/50">
        <span>© {new Date().getFullYear()} INFLUENCEORBIT</span>
        <span>CREATORS / CULTURE / CONNECTIONS</span>
      </div>
    </div>
  </footer>
);

export default Footer;
