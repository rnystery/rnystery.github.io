import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const sectionVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.92, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30, filter: "blur(5px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)" },
};

export default function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="relative py-28 md:py-36 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        {/* === SECTION HEADER === */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-16"
        >
          <div className="flex items-center gap-5 mb-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-neon-cyan/30 to-transparent" />
            <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-neon-cyan neon-glow-cyan tracking-wider hover-text-center cursor-default">
              ОБЗОР
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-neon-cyan/30 to-transparent" />
          </div>
          <p className="text-center font-pixel text-xs sm:text-sm text-gray-600 tracking-widest">
            // PERSONAL_DATA_BLOCK // CLEARANCE_LEVEL: PUBLIC
          </p>
        </motion.div>

        {/* === MAIN INFO PANEL === */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15, duration: 0.9, ease: "easeOut" }}
          className="panel p-8 md:p-12 mb-8 hover-lift"
        >
          <div className="absolute inset-0 scan-lines pointer-events-none" />

          <div className="font-pixel text-sm sm:text-base text-neon-cyan/40 mb-6 tracking-wider">
            {">"} cat ~/about.md
          </div>

          <p className="text-gray-300 leading-relaxed text-xl sm:text-2xl md:text-3xl mb-10 hover-text cursor-default">
            {about.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="border border-[#1a1a3e] bg-[#070714] p-6 relative overflow-hidden hover-lift group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-neon-magenta/20 group-hover:bg-neon-magenta/50 transition-colors duration-300" />
              <div className="font-pixel text-xs sm:text-sm text-neon-magenta/50 mb-3 tracking-widest">
                СПЕЦИАЛИЗАЦИЯ
              </div>
              <p className="text-gray-200 text-lg sm:text-xl md:text-2xl hover-text cursor-default">{about.specialization}</p>
            </motion.div>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="border border-[#1a1a3e] bg-[#070714] p-6 relative overflow-hidden hover-lift group"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-neon-green/20 group-hover:bg-neon-green/50 transition-colors duration-300" />
              <div className="font-pixel text-xs sm:text-sm text-neon-green/50 mb-3 tracking-widest">
                ОПЫТ
              </div>
              <p className="text-gray-200 text-lg sm:text-xl md:text-2xl hover-text cursor-default">{about.experience}</p>
            </motion.div>
          </div>
        </motion.div>

        {/* === STRENGTHS PANEL === */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.3, duration: 0.9, ease: "easeOut" }}
          className="panel panel-magenta p-8 md:p-12 hover-lift"
        >
          <div className="absolute inset-0 scan-lines-magenta pointer-events-none" />

          <div className="font-pixel text-sm sm:text-base text-neon-magenta/40 mb-8 tracking-wider">
            {">"} scan --strengths --verbose
          </div>

          <div className="grid gap-5">
            {about.strengths.map((strength, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                className="flex items-start gap-4 group cursor-default"
              >
                <div className="w-3 h-3 mt-2 bg-neon-magenta/50 rotate-45 flex-shrink-0 group-hover:bg-neon-magenta group-hover:scale-150 transition-all duration-300" />
                <p className="text-gray-300 text-lg sm:text-xl md:text-2xl leading-relaxed hover-text">
                  {strength}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-5 border-t border-neon-magenta/10">
            <p className="font-pixel text-xs sm:text-sm text-gray-700 tracking-wider">
              {">"} scan complete // {about.strengths.length} modules loaded ✓
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
