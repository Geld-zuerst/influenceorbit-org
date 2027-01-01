import { motion } from "framer-motion";
import campaignImg from "@/assets/banner.png";

const HeroSection = () => {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#F9F5EB] px-3 pb-3 pt-20 text-[#080808] md:px-6 md:pt-24">
      {/* Depth behind the glass so the blur has something to pick up */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(115%_115%_at_6%_4%,rgba(8,8,8,0.16),rgba(8,8,8,0)_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(95%_95%_at_94%_92%,rgba(150,120,80,0.7),rgba(150,120,80,0)_64%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(65%_65%_at_24%_78%,rgba(255,255,255,0.95),rgba(255,255,255,0)_62%)]" />
        <div className="absolute -right-[12%] top-[14%] h-[40vw] w-[40vw] rounded-full bg-[#080808]/[0.14] blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#F9F5EB] via-[#F9F5EB]/85 to-transparent" />
      </div>

      <div className="relative flex flex-1 flex-col rounded-[22px] border border-white/60 bg-gradient-to-br from-white/70 via-white/35 to-white/15 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_26px_70px_-34px_rgba(8,8,8,0.4)] backdrop-blur-2xl md:rounded-[28px] md:p-8">
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-br from-white/35 via-transparent to-transparent md:rounded-[28px]" />
        <div className="relative grid grid-cols-[1fr_42%] items-start gap-8 md:grid-cols-[1fr_34%]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-[720px] font-editorial text-[34px] leading-[0.9] md:text-[46px] md:leading-[0.88]"
          >
            Creativity that moves brands.
            <br />
            Influence that moves culture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative h-28 overflow-hidden border border-[#080808]/25 md:h-44"
          >
            <img src={campaignImg} alt="InfluenceOrbit campaign artwork" className="h-full w-full object-cover grayscale-[35%]" />
            <div className="absolute inset-0 grid place-items-center bg-[#080808]/10">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-[#F9F5EB] bg-[#080808]/20 text-[10px] text-[#F9F5EB]">▶</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-auto mb-6 md:mb-10">
          <motion.div
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 1, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
            className="whitespace-nowrap font-display text-[15vw] font-black leading-[0.69] tracking-[-0.078em]"
          >
            INFLUENCE
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.48 }}
            className="relative -mt-[0.5vw] h-[14vw] overflow-hidden"
          >
            <div className="absolute inset-0 whitespace-nowrap text-center font-display text-[15vw] font-black leading-[0.69] tracking-[-0.078em]">
              ORBIT
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#080808]/20" />
          </motion.div>
        </div>
      </div>

      <div className="relative mt-3 flex items-end justify-between gap-4 border-t border-[#080808]/30 pt-3">
        <p className="text-[8px] font-bold tracking-[0.16em] sm:text-[10px]">CREATORS / CULTURE / CONNECTIONS / CAMPAIGNS</p>
        <button
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          className="shrink-0 text-[8px] font-bold tracking-[0.16em] sm:text-[10px]"
        >
          SCROLL TO EXPLORE ↓
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
