import { motion } from "framer-motion";
import WorldBackground from "./components/WorldBackground";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

import { portfolioData } from "./data/portfolio";

function App() {
  return (
    <div className="relative min-h-screen bg-[#050510] overflow-x-hidden font-tech">
      {/* Fixed world background */}
      <WorldBackground />



      {/* Scrollable content */}
      <div className="relative z-10">
        {/* Hero */}
        <HeroSection />

        {/* About */}
        <AboutSection />

        {/* Skills */}
        <SkillsSection />

        {/* Projects */}
        <ProjectsSection />

        {/* Contacts */}
        <ContactSection />

        {/* === FOOTER === */}
        <footer className="relative pt-12 pb-20 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-3xl mx-auto px-6"
          >
            <div className="flex flex-col items-center gap-6">
              {/* Nickname */}
              <span className="font-pixel text-sm sm:text-base text-neon-cyan/40 tracking-[0.4em] hover-text-center cursor-default">
                {portfolioData.developer.nickname.toUpperCase()}
              </span>

              {/* System status row */}
              <div className="flex items-center gap-5 flex-wrap justify-center">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full bg-neon-green/60"
                    style={{ animation: "pulse-neon 2s infinite" }}
                  />
                  <span className="font-pixel text-xs text-neon-green/40 tracking-widest">
                    ONLINE
                  </span>
                </div>
                <span className="font-pixel text-xs text-gray-800">│</span>
                <span className="font-pixel text-xs text-gray-700 tracking-widest">
                  {portfolioData.developer.country.toUpperCase()}
                </span>
                <span className="font-pixel text-xs text-gray-800">│</span>
                <span className="font-pixel text-xs text-gray-700 tracking-widest">
                  2024
                </span>
              </div>

              {/* Scroll to top */}
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                whileHover={{ y: -4, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="group flex flex-col items-center gap-3 cursor-pointer mt-4"
              >
                <svg
                  className="w-6 h-6 text-neon-cyan/30 group-hover:text-neon-cyan/70 transition-colors duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                </svg>
                <span className="font-pixel text-xs text-gray-800 group-hover:text-neon-cyan/40 transition-colors duration-300 tracking-widest">
                  RETURN_TO_TOP
                </span>
              </motion.button>

              {/* Click hint */}
              <p className="font-pixel text-xs text-gray-800/50 tracking-[0.15em] text-center leading-relaxed mt-2">
                ☄ CLICK ANYWHERE FOR COMET ☄
              </p>

              {/* Copyright */}
              <p className="font-pixel text-xs text-gray-800 tracking-[0.15em] text-center leading-relaxed">
                BUILT WITH ♥ AND TYPESCRIPT // ALL SYSTEMS OPERATIONAL
              </p>
            </div>
          </motion.div>
        </footer>
      </div>
    </div>
  );
}

export default App;
