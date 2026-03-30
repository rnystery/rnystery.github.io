import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const categoryColors = ["#00f0ff", "#ff00ff", "#00ff88"];
const categoryGlows = ["neon-glow-cyan", "neon-glow-magenta", "neon-glow-green"];

const cardVariants = {
  hidden: { opacity: 0, y: 70, scale: 0.9, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export default function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="relative py-28 md:py-36 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* === SECTION HEADER === */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.92, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-16"
        >
          <div className="flex items-center gap-5 mb-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-neon-green/30 to-transparent" />
            <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-neon-green neon-glow-green tracking-wider hover-text-center cursor-default">
              МОДУЛИ
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-neon-green/30 to-transparent" />
          </div>
          <p className="text-center font-pixel text-xs sm:text-sm text-gray-600 tracking-widest">
            // TECH_LAB // SKILLS_MATRIX // {skills.reduce((a, c) => a + c.items.length, 0)} ENTRIES
          </p>
        </motion.div>

        {/* === SKILLS GRID === */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category, ci) => (
            <motion.div
              key={category.category}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: ci * 0.18, duration: 0.8, ease: "easeOut" }}
              className="panel p-7 sm:p-8 relative overflow-hidden hover-lift group/card"
              style={{
                borderColor: categoryColors[ci] + "22",
                boxShadow: `0 0 25px ${categoryColors[ci]}08, inset 0 0 25px ${categoryColors[ci]}03`,
              }}
            >
              <div className="absolute inset-0 scan-lines pointer-events-none" />

              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover/card:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, transparent, ${categoryColors[ci]}44, transparent)`,
                }}
              />

              {/* Holographic shimmer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(105deg, transparent 40%, ${categoryColors[ci]}08 50%, transparent 60%)`,
                    animation: "holo-shimmer 3s ease-in-out infinite",
                  }}
                />
              </div>

              {/* Category header */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl sm:text-4xl">{category.icon}</span>
                <h3
                  className={`font-pixel text-base sm:text-lg md:text-xl tracking-wider ${categoryGlows[ci]} hover-text cursor-default`}
                  style={{ color: categoryColors[ci] }}
                >
                  {category.category.toUpperCase()}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-5">
                {category.items.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -15, filter: "blur(3px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.15 + si * 0.08 + 0.3, duration: 0.5 }}
                    className="group/skill"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg sm:text-xl md:text-2xl text-gray-300 hover-text cursor-default group-hover/skill:text-gray-100 transition-colors duration-300">
                        {skill.name}
                      </span>
                      <span
                        className="font-pixel text-sm sm:text-base transition-all duration-300"
                        style={{ color: categoryColors[ci] + "aa" }}
                      >
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-[8px] bg-[#12122a] rounded-sm overflow-hidden border border-[#1a1a3e]/50 group-hover/skill:border-[#2a2a5e]/70 transition-colors duration-300">
                      <motion.div
                        className="h-full rounded-sm relative overflow-hidden"
                        style={{
                          background: `linear-gradient(90deg, ${categoryColors[ci]}44, ${categoryColors[ci]}88)`,
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: ci * 0.15 + si * 0.08 + 0.5,
                          ease: "easeOut",
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-30"
                          style={{
                            background: `linear-gradient(90deg, transparent 0%, ${categoryColors[ci]} 50%, transparent 100%)`,
                            backgroundSize: "200% 100%",
                            animation: "pulse-neon 2s infinite",
                          }}
                        />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7 pt-4 border-t border-[#1a1a3e]/50">
                <p className="font-pixel text-xs sm:text-sm text-gray-700 tracking-wider">
                  MODULE_LOADED // {category.items.length} SKILLS
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
