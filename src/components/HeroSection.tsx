import { motion } from "framer-motion";
import campaignImg from "@/assets/banner.png";

const HeroSection = () => {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#F9F5EB] px-5 pb-5 pt-24 text-[#080808] md:px-10 md:pt-28">
      <div className="grid grid-cols-[1fr_42%] items-start gap-8 md:grid-cols-[1fr_34%]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-[720px] font-editorial text-[30px] leading-[0.88] md:text-[36px]"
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

      <div className="mt-auto mb-[4.5rem] md:mb-[5.5rem]">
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
          <div
            className="absolute inset-0 whitespace-nowrap text-center font-display text-[15vw] font-black leading-[0.69] tracking-[-0.078em] text-transparent"
            style={{
              backgroundImage: `url(${campaignImg})`,
              backgroundSize: "cover",
              backgroundPosition: "center 48%",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
            }}
          >
            ORBIT
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#080808]/20" />
        </motion.div>
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 border-t border-[#080808]/30 pt-3 md:left-10 md:right-10">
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
