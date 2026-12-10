export type SectionId =
  | "overview"
  | "about"
  | "development"
  | "trading"
  | "journey"
  | "contact";

export type SectionItem = {
  id: SectionId;
  label: string;
  code: string;
  tagline: string;
};

export type ProjectCategory = "Android" | "Web";

export type ProjectItem = {
  name: string;
  type: string;
  category: ProjectCategory;
  status: string;
  description: string;
  details: string;
  tech: string[];
  number: string;
  accentTone: "lime" | "cyan" | "violet" | "accent";
  repoUrl?: string;
  repoLabel?: string;
};

export type CaseStudy = {
  overview: string;
  challenge: string;
  features: string[];
  architecture: string;
  next: string[];
};

export type AccentOption = {
  name: string;
  value: string;
  rgb: string;
  role: string;
};

export const DEFAULT_ACCENT = "#B7F36B";
export const ACCENT_STORAGE_KEY = "monolith-accent-v1";

export const sections: SectionItem[] = [
  { id: "overview", label: "Overview", code: "01", tagline: "Command Deck" },
  { id: "about", label: "About", code: "02", tagline: "Identity & Stack" },
  { id: "development", label: "Development", code: "03", tagline: "Engineering Archive" },
  { id: "trading", label: "Trading", code: "04", tagline: "Markets Desk" },
  { id: "journey", label: "Journey", code: "05", tagline: "Evolution Log" },
  { id: "contact", label: "Contact", code: "06", tagline: "Direct Channels" },
];

export const projects: ProjectItem[] = [
  {
    name: "FX Journal",
    type: "TRADING APPLICATION",
    category: "Android",
    status: "IN DEVELOPMENT",
    description:
      "A personal trading journal designed to turn trade data into actionable insights.",
    details:
      "FX Journal is an Android trading journal focused on recording trades, monitoring positions, analysing performance and building better trading habits. The goal is to combine journaling, analytics and market information in one practical application.",
    tech: ["Kotlin", "Android", "Room"],
    number: "01",
    accentTone: "cyan",
    repoUrl: "https://github.com/Pk-249",
    repoLabel: "GITHUB PROFILE",
  },
  {
    name: "MyLauncher",
    type: "ANDROID EXPERIENCE",
    category: "Android",
    status: "IN DEVELOPMENT",
    description:
      "A customizable Android launcher built around flexibility, personalization and modern interaction.",
    details:
      "MyLauncher is an exploration of what a personal Android launcher can become. The project focuses on customization, app organization, widgets, transitions, gestures and a modern interface designed around the user's preferences.",
    tech: ["Kotlin", "Android", "UI"],
    number: "02",
    accentTone: "violet",
    repoUrl: "https://github.com/Pk-249",
    repoLabel: "GITHUB PROFILE",
  },
  {
    name: "Jidderhs Heaven",
    type: "ECOMMERCE",
    category: "Web",
    status: "PROJECT",
    description:
      "A digital storefront designed to deliver a modern, responsive shopping experience.",
    details:
      "Jidderhs Heaven is an ecommerce project built around a responsive storefront, product management and a Supabase-powered backend. Its broader direction includes an admin dashboard, order management and an improved shopping experience.",
    tech: ["Next.js", "Supabase", "JavaScript"],
    number: "03",
    accentTone: "lime",
    repoUrl: "https://github.com/Pk-249/Io",
    repoLabel: "VIEW SOURCE",
  },
  {
    name: "Dual Portfolio",
    type: "PERSONAL PLATFORM",
    category: "Web",
    status: "IN DEVELOPMENT",
    description:
      "A digital identity connecting my interests in development, markets and technology.",
    details:
      "Dual Portfolio is this personal digital space. It brings together software projects, development interests, trading, learning and contact information through a custom-designed interface.",
    tech: ["Next.js", "TypeScript", "Design"],
    number: "04",
    accentTone: "accent",
    repoUrl: "https://github.com/Pk-249",
    repoLabel: "GITHUB PROFILE",
  },
];

export const caseStudies: Record<string, CaseStudy> = {
  "FX Journal": {
    overview:
      "A personal trading journal designed to record, review and analyse trading activity.",
    challenge:
      "Trading information can become scattered across platforms, making consistent performance reviews difficult.",
    features: [
      "Trade recording and history",
      "Performance analytics",
      "Risk and reward tracking",
      "Market monitoring",
      "Trading performance dashboard",
    ],
    architecture:
      "An Android application using Kotlin and Room for local data persistence, organised around separate UI and data components.",
    next: [
      "Expand analytics and visualisations",
      "Improve live market data integration",
      "Enhance calendar-based trade reviews",
    ],
  },
  MyLauncher: {
    overview:
      "A personal Android launcher exploring flexibility, customisation and modern home-screen interaction.",
    challenge:
      "Conventional launchers can restrict personalisation and provide limited control over the overall experience.",
    features: [
      "Custom home-screen experience",
      "Enhanced app drawer",
      "Personalisation interface",
      "Gesture and transition exploration",
      "Widget integration direction",
    ],
    architecture:
      "An Android project built with Kotlin, organised around launcher UI features and functionality.",
    next: [
      "Expand customisation controls",
      "Refine transitions and animations",
      "Improve widget integration",
    ],
  },
  "Jidderhs Heaven": {
    overview:
      "An ecommerce storefront connecting product discovery, shopping and backend-powered store management.",
    challenge:
      "A useful online store needs more than a product grid: it needs a coherent shopping experience and a foundation for order and inventory management.",
    features: [
      "Responsive storefront",
      "Product catalogue",
      "Shopping cart workflow",
      "Supabase backend integration",
      "Admin dashboard development",
    ],
    architecture:
      "A Next.js web application using JavaScript, with Supabase providing the backend foundation.",
    next: [
      "Complete payment workflow integration",
      "Improve order management",
      "Expand inventory management",
    ],
  },
  "Dual Portfolio": {
    overview:
      "A personal digital interface connecting software development, trading interests, projects and learning.",
    challenge:
      "A personal portfolio should communicate its creator's work and interests through something more engaging than a conventional static page.",
    features: [
      "Interactive portfolio dashboard",
      "Project filtering and case studies",
      "Trading and development sections",
      "Responsive navigation",
      "Customisable accent colour",
    ],
    architecture:
      "A Next.js frontend using React, TypeScript and CSS for an interactive component-driven interface.",
    next: [
      "Expand project case studies",
      "Integrate GitHub activity",
      "Deploy and refine the platform",
    ],
  },
};

export const accents: AccentOption[] = [
  { name: "Electric Lime", value: "#B7F36B", rgb: "183, 243, 107", role: "PRIMARY" },
  { name: "Cyber Cyan", value: "#6BE4F3", rgb: "107, 228, 243", role: "SYSTEMS" },
  { name: "Ultraviolet", value: "#B59BFF", rgb: "181, 155, 255", role: "MARKETS" },
  { name: "Solar Amber", value: "#FFAD70", rgb: "255, 173, 112", role: "SIGNAL" },
  { name: "Plasma Rose", value: "#FF83B5", rgb: "255, 131, 181", role: "PULSE" },
];

export const toolkitGroups = [
  {
    title: "Mobile & Systems",
    code: "01",
    tone: "cyan" as const,
    skills: ["Kotlin", "Android"],
    caption: "Native Android UI, Room persistence, and device-level experiences.",
  },
  {
    title: "Web & Backend",
    code: "02",
    tone: "lime" as const,
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "Supabase"],
    caption: "Full-stack interfaces, real-time data flows, and scalable storefronts.",
  },
  {
    title: "Workflow & Craft",
    code: "03",
    tone: "violet" as const,
    skills: ["Git"],
    caption: "Versioned iteration, clean architecture, and disciplined execution.",
  },
];

export const tradingPillars = [
  {
    kicker: "METHODOLOGY",
    code: "01",
    tone: "cyan" as const,
    title: "Structured analysis",
    description:
      "My approach to market structure, analysis and trade execution.",
    focus: "STRUCTURE · LIQUIDITY · EXECUTION",
  },
  {
    kicker: "RISK",
    code: "02",
    tone: "lime" as const,
    title: "Risk comes first",
    description:
      "Decisions built around risk management rather than unrealistic expectations.",
    focus: "CAPITAL PRESERVATION · DEFINED DOWNSIDE",
  },
  {
    kicker: "JOURNAL",
    code: "03",
    tone: "violet" as const,
    title: "Review & improve",
    description:
      "Learning from documented trades, mistakes, observations and patterns.",
    focus: "FEEDBACK LOOP · PATTERN RECOGNITION",
  },
];

export const tradingProtocols = [
  {
    id: "pre-market",
    label: "01 / PRE-MARKET",
    title: "Context before commitment",
    checklist: [
      "Map higher-timeframe structure and key liquidity zones before looking for setups.",
      "Identify scheduled macro events and session volatility windows.",
      "Define invalidation levels prior to calculating position exposure.",
    ],
  },
  {
    id: "execution",
    label: "02 / EXECUTION",
    title: "Asymmetric risk framing",
    checklist: [
      "Size every position strictly from predefined stop distance and account risk cap.",
      "Execute only when price action aligns with the documented playbook.",
      "Zero impulsive entries or mid-trade rule overrides.",
    ],
  },
  {
    id: "review",
    label: "03 / POST-TRADE",
    title: "Objective debrief",
    checklist: [
      "Log execution quality separately from trade outcome inside FX Journal.",
      "Tag recurring behavioural mistakes and structural observations.",
      "Refine rules only from statistically meaningful sample reviews.",
    ],
  },
];

export const journeyChapters = [
  {
    kicker: "CURRENT CHAPTER",
    index: "01",
    status: "ACTIVE",
    title: "Building. Learning. Iterating.",
    description:
      "Exploring software development, Android applications, web technology, trading and personal projects.",
    tags: ["Kotlin & Android", "Next.js & TypeScript", "Market Structure"],
  },
  {
    kicker: "NEXT CHAPTER",
    index: "02",
    status: "HORIZON",
    title: "Better products. Better process.",
    description:
      "Deepening technical skills, refining projects and building a stronger foundation.",
    tags: ["FX Journal v2", "Verified Analytics", "Scalable Systems"],
  },
];

export type SocialChannel = {
  id: string;
  label: string;
  handle: string;
  category: string;
  href: string;
  external: boolean;
  tone: "lime" | "cyan" | "violet";
};

export const socialChannels: SocialChannel[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@PK-249",
    category: "CODE ARCHIVE",
    href: "https://github.com/PK-249",
    external: true,
    tone: "lime",
  },
  {
    id: "email",
    label: "Email",
    handle: "muhammadismail249007@gmail.com",
    category: "DIRECT MAIL",
    href: "mailto:muhammadismail249007@gmail.com",
    external: false,
    tone: "cyan",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Connect professionally",
    category: "NETWORK",
    href: "https://linkedin.com/in/YOUR_USERNAME",
    external: true,
    tone: "cyan",
  },
  {
    id: "telegram",
    label: "Telegram",
    handle: "@Mudee24",
    category: "INSTANT CHAT",
    href: "https://t.me/Mudee24",
    external: true,
    tone: "cyan",
  },
  {
    id: "x",
    label: "X",
    handle: "@Mudee24",
    category: "UPDATES & THOUGHTS",
    href: "https://x.com/Mudee24",
    external: true,
    tone: "lime",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "Channel",
    category: "VIDEO LOGS",
    href: "https://youtube.com/@YOUR_USERNAME",
    external: true,
    tone: "violet",
  },
  {
    id: "discord",
    label: "Discord",
    handle: "Mudee24",
    category: "COMMUNITY",
    href: "https://discord.com/users/Mudee24",
    external: true,
    tone: "violet",
  },
  {
    id: "fiverr",
    label: "Fiverr",
    handle: "YOUR_USERNAME",
    category: "FREELANCE SERVICES",
    href: "https://www.fiverr.com/YOUR_USERNAME",
    external: true,
    tone: "lime",
  },
  {
    id: "upwork",
    label: "Upwork",
    handle: "YOUR_USERNAME",
    category: "PROFESSIONAL FREELANCING",
    href: "https://www.upwork.com/freelancers/~YOUR_USERNAME",
    external: true,
    tone: "lime",
  },
  {
    id: "behance",
    label: "Behance",
    handle: "YOUR_USERNAME",
    category: "CREATIVE PORTFOLIO",
    href: "https://www.behance.net/YOUR_USERNAME",
    external: true,
    tone: "cyan",
  },
  {
    id: "dribbble",
    label: "Dribbble",
    handle: "YOUR_USERNAME",
    category: "DESIGN SHOWCASE",
    href: "https://dribbble.com/YOUR_USERNAME",
    external: true,
    tone: "violet",
  },
  {
    id: "linktree",
    label: "Linktree",
    handle: "YOUR_USERNAME",
    category: "ALL MY LINKS",
    href: "https://linktr.ee/YOUR_USERNAME",
    external: true,
    tone: "lime",
  },
];
