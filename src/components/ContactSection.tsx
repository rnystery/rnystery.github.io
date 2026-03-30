import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

const contactItems = [
  {
    label: "EMAIL",
    value: portfolioData.contacts.email,
    href: `mailto:${portfolioData.contacts.email}`,
    icon: "📧",
    color: "#00f0ff",
  },
  {
    label: "GITHUB",
    value: portfolioData.contacts.github.replace("https://", ""),
    href: portfolioData.contacts.github,
    icon: "💻",
    color: "#c8c8e8",
  },
  {
    label: "TELEGRAM",
    value: portfolioData.contacts.telegram.replace("https://", ""),
    href: portfolioData.contacts.telegram,
    icon: "📡",
    color: "#00ff88",
  },
  {
    label: "VK",
    value: portfolioData.contacts.vk.replace("https://", ""),
    href: portfolioData.contacts.vk,
    icon: "🌐",
    color: "#ff00ff",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.92, filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)" },
};

export default function ContactSection() {
  return (
    <section
      id="contacts"
      className="relative py-28 md:py-36 px-6 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto w-full relative">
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
              СВЯЗЬ
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-neon-cyan/30 to-transparent" />
          </div>
          <p className="text-center font-pixel text-xs sm:text-sm text-gray-600 tracking-widest">
            // COMM_STATION // OPEN_CHANNELS
          </p>
        </motion.div>

        {/* === TERMINAL PANEL === */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ delay: 0.15, duration: 0.9, ease: "easeOut" }}
          className="panel p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 scan-lines pointer-events-none" />

          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neon-cyan/50" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neon-cyan/50" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neon-cyan/50" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neon-cyan/50" />

          {/* Terminal header bar */}
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-neon-cyan/10">
            <div className="w-3 h-3 rounded-full bg-neon-green/50" />
            <div className="w-3 h-3 rounded-full bg-neon-orange/50" />
            <div className="w-3 h-3 rounded-full bg-red-500/40" />
            <span className="ml-5 font-pixel text-xs text-gray-600 tracking-widest">
              COMM_TERMINAL v2.4.1
            </span>
          </div>

          {/* Init messages */}
          <div className="space-y-2 mb-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-pixel text-xs sm:text-sm text-neon-cyan/40 tracking-wider"
            >
              {">"} initializing comm channels...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="font-pixel text-xs sm:text-sm text-neon-green/40 tracking-wider"
            >
              {">"} connection established ✓
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="font-pixel text-xs sm:text-sm text-gray-600 tracking-wider"
            >
              {">"} {contactItems.length} channels available:
            </motion.p>
          </div>

          {/* Contact items */}
          <div className="space-y-4">
            {contactItems.map((contact, i) => (
              <motion.a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.12, duration: 0.6, ease: "easeOut" }}
                whileHover={{ x: 10, scale: 1.03 }}
                className="group flex items-center gap-5 p-5 sm:p-6 relative overflow-hidden rounded-sm cursor-pointer
                  border border-transparent hover:border-opacity-30 transition-all duration-400"
                style={{
                  background: "linear-gradient(135deg, rgba(8,8,24,0.6) 0%, rgba(12,12,30,0.4) 100%)",
                }}
              >
                {/* Animated left border glow */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] opacity-30 group-hover:opacity-100 transition-all duration-500"
                  style={{
                    background: `linear-gradient(to bottom, transparent, ${contact.color}, transparent)`,
                    boxShadow: `0 0 10px ${contact.color}44`,
                  }}
                />

                {/* Bottom highlight line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-60 transition-all duration-500"
                  style={{
                    background: `linear-gradient(90deg, ${contact.color}00, ${contact.color}44, ${contact.color}00)`,
                  }}
                />

                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at left center, ${contact.color}08, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div className="relative flex-shrink-0">
                  <span className="text-3xl sm:text-4xl relative z-10 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {contact.icon}
                  </span>
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500 -m-2"
                    style={{
                      boxShadow: `0 0 16px ${contact.color}`,
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0 relative z-10">
                  <div className="flex items-center gap-3 mb-1">
                    <span
                      className="font-pixel text-xs sm:text-sm tracking-[0.25em] opacity-50 group-hover:opacity-90 transition-opacity duration-300"
                      style={{ color: contact.color }}
                    >
                      {contact.label}
                    </span>
                    <div
                      className="h-[1px] flex-1 opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                      style={{ backgroundColor: contact.color }}
                    />
                  </div>
                  <div className="text-gray-400 text-lg sm:text-xl md:text-2xl truncate group-hover:text-gray-100 transition-colors duration-300 font-tech hover-text">
                    {contact.value}
                  </div>
                </div>

                {/* Arrow indicator */}
                <div className="relative z-10 flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-gray-700 group-hover:text-gray-300 transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Terminal footer */}
          <div className="mt-10 pt-4 border-t border-[#1a1a3e]">
            <p className="font-pixel text-xs sm:text-sm text-gray-700 tracking-wider">
              {">"} end of transmission // signal strength: ████████░░ 82%
            </p>
          </div>
        </motion.div>

        {/* === BOTTOM DECORATION === */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <p className="font-pixel text-xs sm:text-sm text-gray-700 tracking-[0.2em] hover-text-center cursor-default">
            // READY TO CONNECT //
          </p>
        </motion.div>
      </div>
    </section>
  );
}
