import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const navItems = [
  { id: "about", label: "ОБЗОР" },
  { id: "skills", label: "МОДУЛИ" },
  { id: "projects", label: "ПРОЕКТЫ" },
  { id: "contacts", label: "СВЯЗЬ" },
];

export default function HeroSection() {
  const { developer } = portfolioData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* === MAIN HOLOGRAPHIC PANEL === */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 40, filter: "blur(12px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 w-full max-w-3xl"
      >
        <div className="panel p-10 md:p-16 relative overflow-hidden">
          <div className="absolute inset-0 scan-lines pointer-events-none" />

          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-neon-cyan/70" />
          <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-neon-cyan/70" />
          <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-neon-cyan/70" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-neon-cyan/70" />

          {/* Scanning beam */}
          <div
            className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent pointer-events-none"
            style={{ animation: "scan-down 4s linear infinite" }}
          />

          {/* System status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-pixel text-xs sm:text-sm text-neon-cyan/50 mb-10 tracking-[0.15em]"
          >
            {">"} SYS.INIT // STATUS: ONLINE // LOC: {developer.country.toUpperCase()}
          </motion.div>

          {/* Nickname */}
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="font-pixel text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-neon-cyan neon-glow-cyan-strong mb-5 leading-relaxed"
          >
            <span className="hover-text-center cursor-default">
              {developer.nickname}
            </span>
          </motion.h1>

          {/* Real name */}
          <motion.p
            initial={{ opacity: 0, filter: "blur(5px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ delay: 1 }}
            className="text-2xl sm:text-3xl md:text-4xl text-gray-400 mb-4 font-tech"
          >
            <span className="hover-text-center cursor-default">{developer.name}</span>
          </motion.p>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="font-pixel text-sm sm:text-base md:text-lg text-neon-magenta neon-glow-magenta mb-8 tracking-wider"
          >
            <span className="hover-text-center cursor-default">
              {"// "}{developer.title.toUpperCase()}
            </span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="text-gray-300 mb-12 text-xl sm:text-2xl md:text-3xl leading-relaxed max-w-2xl mx-auto text-center"
          >
            <span className="hover-text-center cursor-default">
              {developer.tagline}
            </span>
          </motion.p>

          {/* Navigation buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            {navItems.map((item) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                whileHover={{ scale: 1.12, y: -3 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="group relative px-6 py-4 border border-neon-cyan/25 text-neon-cyan font-pixel text-sm sm:text-base
                  hover:bg-neon-cyan/8 hover:border-neon-cyan/50
                  transition-colors duration-300 tracking-widest overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: "inset 0 0 20px rgba(0,240,255,0.08)" }}
                />
                <span className="relative">[{item.label}]</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* === SCROLL INDICATOR === */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-pixel text-xs text-neon-cyan/30 tracking-widest">SCROLL</span>
          <svg className="w-5 h-5 text-neon-cyan/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
