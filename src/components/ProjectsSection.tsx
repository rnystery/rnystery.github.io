import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.88, filter: "blur(12px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

export default function ProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="relative py-28 md:py-36 px-6 overflow-hidden">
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
            <div className="h-[1px] flex-1 bg-gradient-to-r from-neon-orange/30 to-transparent" />
            <h2 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-neon-orange neon-glow-orange tracking-wider hover-text-center cursor-default">
              ПРОЕКТЫ
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-neon-orange/30 to-transparent" />
          </div>
          <p className="text-center font-pixel text-xs sm:text-sm text-gray-600 tracking-widest">
            // PROJECT_ARCHIVE // {projects.length} ENTRIES FOUND
          </p>
        </motion.div>

        {/* === PROJECTS GRID === */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.14, duration: 0.8, ease: "easeOut" }}
              className="group"
            >
              <div
                className="panel p-7 sm:p-10 h-full relative overflow-hidden hover-lift"
                style={{
                  borderColor: project.color + "22",
                }}
              >
                <div className="absolute inset-0 scan-lines pointer-events-none" />

                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.color}66, transparent)`,
                  }}
                />

                {/* Holographic shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(105deg, transparent 40%, ${project.color}06 50%, transparent 60%)`,
                      animation: "holo-shimmer 3s ease-in-out infinite",
                    }}
                  />
                </div>

                {/* Corner glow on hover */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: `radial-gradient(circle at top right, ${project.color}0a, transparent)`,
                  }}
                />

                {/* Monitor bezel header */}
                <div
                  className="flex items-center gap-3 mb-6 pb-4 border-b"
                  style={{ borderColor: project.color + "15" }}
                >
                  <div
                    className="w-3 h-3 rounded-full group-hover:scale-125 transition-transform duration-300"
                    style={{ backgroundColor: project.color + "55" }}
                  />
                  <div className="w-3 h-3 rounded-full bg-gray-700/50" />
                  <div className="w-3 h-3 rounded-full bg-gray-700/50" />
                  <span className="ml-auto font-pixel text-xs text-gray-600 tracking-wider">
                    PRJ_{String(i + 1).padStart(3, "0")}
                  </span>
                </div>

                {/* Project name */}
                <h3
                  className="font-pixel text-base sm:text-lg md:text-xl mb-4 tracking-wider hover-text cursor-default"
                  style={{ color: project.color }}
                >
                  {project.name}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-lg sm:text-xl md:text-2xl leading-relaxed mb-7 group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-3 mb-7">
                  {project.stack.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.12, y: -2 }}
                      className="px-3 py-1.5 font-pixel text-xs border tracking-wider cursor-default transition-colors duration-300"
                      style={{
                        borderColor: project.color + "25",
                        color: project.color + "bb",
                        backgroundColor: project.color + "08",
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Link */}
                <motion.a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  className="inline-flex items-center gap-3 transition-all duration-300 group/link"
                  style={{ color: project.color + "99" }}
                >
                  <span className="font-pixel text-xs sm:text-sm tracking-wider group-hover/link:underline">
                    [OPEN_REPO]
                  </span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
