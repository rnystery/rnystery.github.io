// ============================================
// ПОРТФОЛИО — ВСЕ ДАННЫЕ
// Измените значения ниже под себя
// ============================================

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  icon: string;
  items: Skill[];
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  link: string;
  color: string;
}

export interface PortfolioData {
  developer: {
    name: string;
    nickname: string;
    country: string;
    title: string;
    tagline: string;
  };
  about: {
    description: string;
    specialization: string;
    experience: string;
    strengths: string[];
  };
  skills: SkillCategory[];
  projects: Project[];
  contacts: {
    email: string;
    github: string;
    vk: string;
    telegram: string;
  };
  seo: {
    title: string;
    description: string;
  };
}

export const portfolioData: PortfolioData = {
  // =====================
  // 👤 РАЗРАБОТЧИК
  // =====================
  developer: {
    name: "Исаев Андрей",       // <-- Замените на своё имя
    nickname: "rnystery",
    country: "Россия",                  // <-- Замените на свою страну
    title: "Full-Stack Разработчик",
    tagline: "Архитектор цифровых миров — превращаю идеи в живые интерфейсы и надёжные системы",
  },

  // =====================
  // 📋 ОБО МНЕ
  // =====================
  about: {
    description:
      "Я — разработчик с 5+ годами опыта, увлечённый созданием сложных и красивых веб-приложений. Моя философия — чистый код, продуманная архитектура и внимание к деталям. Работаю с полным стеком технологий: от пиксельных интерфейсов до серверных API и инфраструктуры.",
    specialization: "Full-Stack Web Development",
    experience: "5+ лет коммерческой разработки",
    strengths: [
      "Чистая архитектура и паттерны проектирования",
      "Высокопроизводительные React-приложения",
      "Адаптивный и доступный UI/UX",
      "REST & GraphQL API проектирование",
      "Оптимизация и масштабирование систем",
      "Быстрое освоение новых технологий",
    ],
  },

  // =====================
  // 🛠 НАВЫКИ
  // =====================
  skills: [
    {
      category: "Frontend",
      icon: "🖥️",
      items: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 92 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Framer Motion", level: 82 },
        { name: "Vue.js", level: 68 },
      ],
    },
    {
      category: "Backend",
      icon: "⚙️",
      items: [
        { name: "Node.js / Express", level: 88 },
        { name: "Python / FastAPI", level: 75 },
        { name: "PostgreSQL", level: 84 },
        { name: "MongoDB", level: 78 },
        { name: "Redis", level: 70 },
      ],
    },
    {
      category: "DevOps & Tools",
      icon: "🔧",
      items: [
        { name: "Docker", level: 80 },
        { name: "Git / GitHub", level: 94 },
        { name: "CI/CD Pipelines", level: 72 },
        { name: "Linux / Bash", level: 76 },
        { name: "Figma", level: 65 },
      ],
    },
  ],

  // =====================
  // 📁 ПРОЕКТЫ
  // =====================
  projects: [
    {
      name: "NeoTracker",
      description:
        "Аналитическая платформа для мониторинга криптовалют в реальном времени. Интерактивные графики, AI-прогнозы и персональные алерты.",
      stack: ["React", "TypeScript", "D3.js", "Node.js", "WebSocket"],
      link: "https://github.com/rnystery/neotracker",
      color: "#00f0ff",
    },
    {
      name: "SynthWave CMS",
      description:
        "Headless CMS с визуальным drag-and-drop редактором, системой плагинов и мультиязычной поддержкой для современных сайтов.",
      stack: ["Next.js", "Prisma", "PostgreSQL", "tRPC", "Tailwind"],
      link: "https://github.com/rnystery/synthwave-cms",
      color: "#ff00ff",
    },
    {
      name: "PixelChat",
      description:
        "Real-time мессенджер с E2E шифрованием, голосовыми сообщениями, видеозвонками и кастомными pixel-art стикерами.",
      stack: ["React", "Socket.io", "Express", "MongoDB", "WebRTC"],
      link: "https://github.com/rnystery/pixelchat",
      color: "#00ff88",
    },
    {
      name: "DataForge",
      description:
        "Визуальный инструмент для ETL-процессов и трансформации данных с интуитивным drag-and-drop интерфейсом и Python-скриптами.",
      stack: ["Vue.js", "Python", "FastAPI", "Pandas", "Docker"],
      link: "https://github.com/rnystery/dataforge",
      color: "#ff8800",
    },
  ],

  // =====================
  // 📡 КОНТАКТЫ
  // =====================
  contacts: {
    email: "rnystery@gmail.com",
    github: "https://github.com/rnystery",
    vk: "https://vk.com/rnystery",
    telegram: "https://t.me/rnystery_dev",
  },

  // =====================
  // 🔍 SEO
  // =====================
  seo: {
    title: "rnystery | Full-Stack Developer Portfolio",
    description:
      "Портфолио Full-Stack разработчика rnystery. React, Next.js, TypeScript, Node.js. Создаю современные веб-приложения и цифровые продукты.",
  },
};
