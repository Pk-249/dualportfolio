"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GitHubShowcase = dynamic(
  () => import("./components/GitHubShowcase"),
  {
    loading: () => (
      <div className="github-loading-placeholder">
        <span className="status-dot" />
        Loading GitHub analytics...
      </div>
    ),
  }
);
import FeaturedProject from "./components/FeaturedProject";

const sections = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "about", label: "About", icon: "◉" },
  { id: "development", label: "Development", icon: "⌘" },
  { id: "trading", label: "Trading", icon: "↗" },
  { id: "journey", label: "Journey", icon: "⌁" },
  { id: "contact", label: "Contact", icon: "↗" },
];

const projects = [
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
  },
];


const caseStudies: Record<string, {
  overview: string;
  challenge: string;
  features: string[];
  architecture: string;
  next: string[];
}> = {
  "FX Journal": {
    overview: "A personal trading journal designed to record, review and analyse trading activity.",
    challenge: "Trading information can become scattered across platforms, making consistent performance reviews difficult.",
    features: [
      "Trade recording and history",
      "Performance analytics",
      "Risk and reward tracking",
      "Market monitoring",
      "Trading performance dashboard"
    ],
    architecture: "An Android application using Kotlin and Room for local data persistence, organised around separate UI and data components.",
    next: [
      "Expand analytics and visualisations",
      "Improve live market data integration",
      "Enhance calendar-based trade reviews"
    ]
  },
  "MyLauncher": {
    overview: "A personal Android launcher exploring flexibility, customisation and modern home-screen interaction.",
    challenge: "Conventional launchers can restrict personalisation and provide limited control over the overall experience.",
    features: [
      "Custom home-screen experience",
      "Enhanced app drawer",
      "Personalisation interface",
      "Gesture and transition exploration",
      "Widget integration direction"
    ],
    architecture: "An Android project built with Kotlin, organised around launcher UI features and functionality.",
    next: [
      "Expand customisation controls",
      "Refine transitions and animations",
      "Improve widget integration"
    ]
  },
  "Jidderhs Heaven": {
    overview: "An ecommerce storefront connecting product discovery, shopping and backend-powered store management.",
    challenge: "A useful online store needs more than a product grid: it needs a coherent shopping experience and a foundation for order and inventory management.",
    features: [
      "Responsive storefront",
      "Product catalogue",
      "Shopping cart workflow",
      "Supabase backend integration",
      "Admin dashboard development"
    ],
    architecture: "A Next.js web application using JavaScript, with Supabase providing the backend foundation.",
    next: [
      "Complete payment workflow integration",
      "Improve order management",
      "Expand inventory management"
    ]
  },
  "Dual Portfolio": {
    overview: "A personal digital interface connecting software development, trading interests, projects and learning.",
    challenge: "A personal portfolio should communicate its creator's work and interests through something more engaging than a conventional static page.",
    features: [
      "Interactive portfolio dashboard",
      "Project filtering and case studies",
      "Trading and development sections",
      "Responsive navigation",
      "Customisable accent colour"
    ],
    architecture: "A Next.js frontend using React, TypeScript and CSS for an interactive component-driven interface.",
    next: [
      "Expand project case studies",
      "Integrate GitHub activity",
      "Deploy and refine the platform"
    ]
  }
};

const accents = [
  { name: "Lime", value: "#B7F36B" },
  { name: "Cyan", value: "#6BE4F3" },
  { name: "Violet", value: "#B59BFF" },
  { name: "Orange", value: "#FFAD70" },
  { name: "Rose", value: "#FF83B5" },
];

function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date())
      );

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return <span>{time || "--:--:--"}</span>;
}

export default function Home() {
  const [active, setActive] = useState("overview");
  const [accent, setAccent] = useState("#B7F36B");
  const [customize, setCustomize] = useState(false);
  const [command, setCommand] = useState(false);
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommand((v) => !v);
      }

      if (e.key === "Escape") {
        setCommand(false);
        setCustomize(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navigate = (id: string) => {
    setActive(id);
    setCommand(false);
    setSearch("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = sections.filter((s) =>
    s.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="background-grid" />

      {/* SIDEBAR */}

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-symbol">
            M<span>.</span>
          </div>
          <div>
            <div className="brand-name">MONOLITH</div>
            <div className="brand-caption">PERSONAL INTERFACE</div>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="navigation">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => navigate(section.id)}
              className={`nav-item ${
                active === section.id ? "nav-active" : ""
              }`}
            >
              <span className="nav-icon">{section.icon}</span>
              <span>{section.label}</span>

              {active === section.id && (
                <span className="nav-indicator" />
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="status-card">
            <div className="status-heading">
              <span className="status-dot" />
              SYSTEM ONLINE
            </div>

            <p>
              Exploring.
              <br />
              Building.
              <br />
              Improving.
            </p>

            <div className="status-footer">
              <span>PERSONAL STATUS</span>
              <span>01 / 01</span>
            </div>
          </div>

          <button
            className="sidebar-customize"
            onClick={() => setCustomize(true)}
          >
            <span>◐</span> Customize interface
          </button>

          <div className="sidebar-version">
            DESIGNED & ENGINEERED
            <br />
            FOR MY OWN UNIVERSE.
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>SPACE</span>
            <span className="breadcrumb-slash">/</span>
            <span className="breadcrumb-current">
              {sections.find((s) => s.id === active)?.label.toUpperCase()}
            </span>
          </div>

          <div className="topbar-right">
            <div className="clock-box">
              <span className="clock-label">LOCAL TIME</span>
              <Clock />
            </div>

            <button
              className="command-button"
              onClick={() => setCommand(true)}
            >
              <span>⌕</span>
              <span className="command-text">Quick access</span>
              <kbd>⌘ K</kbd>
            </button>
          </div>
        </header>

        <div className="content">

          {/* OVERVIEW */}

          {active === "overview" && (
            <>
              <div className="hero">
                <div className="hero-meta">
                  <span className="live-tag">
                    <span className="status-dot" />
                    DIGITAL SPACE / ACTIVE
                  </span>

                  <span className="hero-index">001 — 006</span>
                </div>

                <h1>
                  THINK.
                  <br />
                  <span>BUILD.</span>
                  <br />
                  <span className="hero-outline">EXECUTE.</span>
                </h1>

                <div className="hero-bottom">
                  <p className="hero-description">
                    Developer. Trader. Curious mind.
                    <br />
                    Building things, studying markets and
                    <br />
                    figuring out how the world works.
                  </p>

                  <button
                    className="hero-explore"
                    onClick={() => navigate("development")}
                  >
                    EXPLORE MY WORK
                    <span>↗</span>
                  </button>
                </div>
              </div>

              <div className="section-heading">
                <div>
                  <span className="section-kicker">THE OVERVIEW</span>
                  <h2>Inside my world.</h2>
                </div>

                <span className="section-number">01 / 04</span>
              </div>

              <div className="overview-grid">
                <div className="overview-card identity-card">
                  <div className="card-topline">
                    <span>IDENTITY</span>
                    <span>01</span>
                  </div>

                  <div className="identity-avatar">
                    M<span>.</span>
                  </div>

                  <h3>
                    More than
                    <br />
                    one discipline.
                  </h3>

                  <p>
                    I explore the intersection of software,
                    technology, financial markets and
                    creative problem-solving.
                  </p>

                  <button
                    className="text-link"
                    onClick={() => navigate("about")}
                  >
                    DISCOVER WHO I AM <span>↗</span>
                  </button>
                </div>

                <div className="overview-card focus-card">
                  <div className="card-topline">
                    <span>FOCUS AREAS</span>
                    <span>02</span>
                  </div>

                  <div className="focus-item">
                    <div className="focus-icon">⌘</div>
                    <div>
                      <h3>Development</h3>
                      <p>Apps · Web · Digital products</p>
                    </div>
                    <span className="focus-arrow">↗</span>
                  </div>

                  <div className="focus-item">
                    <div className="focus-icon">↗</div>
                    <div>
                      <h3>Trading</h3>
                      <p>Markets · Analysis · Discipline</p>
                    </div>
                    <span className="focus-arrow">↗</span>
                  </div>

                  <div className="focus-item">
                    <div className="focus-icon">◈</div>
                    <div>
                      <h3>Learning</h3>
                      <p>Research · Experimentation</p>
                    </div>
                    <span className="focus-arrow">↗</span>
                  </div>
                </div>

                <div className="overview-card projects-card">
                  <div className="card-topline">
                    <span>SELECTED PROJECTS</span>
                    <span>03</span>
                  </div>

                  {projects.slice(0, 3).map((project) => (
                    <div className="mini-project" key={project.name}>
                      <span className="mini-project-number">
                        {project.number}
                      </span>

                      <div>
                        <h3>{project.name}</h3>
                        <span>{project.type}</span>
                      </div>

                      <span className="mini-project-arrow">↗</span>
                    </div>
                  ))}

                  <button
                    className="text-link"
                    onClick={() => navigate("development")}
                  >
                    ALL PROJECTS <span>↗</span>
                  </button>
                </div>

                <div className="overview-card philosophy-card">
                  <div className="card-topline">
                    <span>PERSONAL PHILOSOPHY</span>
                    <span>04</span>
                  </div>

                  <div className="philosophy-mark">“</div>

                  <h3>
                    The goal isn&apos;t
                    <br />
                    to look capable.
                    <br />
                    <span>It&apos;s to become capable.</span>
                  </h3>

                  <div className="philosophy-footer">
                    <span>PROCESS OVER APPEARANCE</span>
                    <span>∞</span>
                  </div>
                </div>
              </div>

              <FeaturedProject />

              <GitHubShowcase />

              <div className="bottom-banner">
                <div>
                  <span className="section-kicker">
                    WANT TO EXPLORE FURTHER?
                  </span>
                  <h2>There&apos;s more beneath the surface.</h2>
                </div>

                <button
                  className="banner-button"
                  onClick={() => navigate("journey")}
                >
                  EXPLORE THE JOURNEY <span>↗</span>
                </button>
              </div>
            </>
          )}

          {/* ABOUT */}

          {active === "about" && (
            <div className="subpage">
              <span className="section-kicker">02 / IDENTITY</span>

              <h1 className="subpage-title">
                A mind that
                <br />
                <span>doesn&apos;t sit still.</span>
              </h1>

              <div className="about-layout">
                <div className="about-profile">
                  <div className="profile-monogram">
                    M<span>.</span>
                  </div>
                  <div className="profile-label">PERSONAL PROFILE</div>
                  <h2>
                    Curiosity
                    <br />
                    is the starting point.
                  </h2>
                </div>

                <div className="about-copy">
                  <h2>Who am I?</h2>

                  <p>
                    I&apos;m interested in building useful digital
                    products, understanding technology and
                    learning how financial markets behave.
                  </p>

                  <p>
                    I approach things through experimentation.
                    I don&apos;t want to merely consume technology.
                    I want to understand it, build with it,
                    break things, fix them and improve.
                  </p>

                  <p>
                    My journey is ongoing. This space reflects
                    what I&apos;m working on, what I&apos;m learning
                    and what I have actually accomplished.
                  </p>
                </div>
              </div>

              <div className="section-heading">
                <div>
                  <span className="section-kicker">TOOLKIT</span>
                  <h2>Skills & technologies.</h2>
                </div>
              </div>

              <div className="skills-grid">
                {[
                  "Kotlin",
                  "Android",
                  "JavaScript",
                  "TypeScript",
                  "React",
                  "Next.js",
                  "Supabase",
                  "Git",
                ].map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="status-dot" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DEVELOPMENT */}

          {active === "development" && (
            <div className="subpage projects-page">
              <span className="section-kicker">03 / DEVELOPMENT</span>

              <h1 className="subpage-title">
                Ideas into
                <br />
                <span>digital reality.</span>
              </h1>

              <p className="subpage-description">
                Projects, experiments and products
                built through curiosity and persistence.
              </p>

              <div className="projects-toolbar">
                <div className="projects-toolbar-label">
                  <span className="status-dot" />
                  PROJECT ARCHIVE
                </div>

                <div className="project-filters">
                  {["All", "Android", "Web"].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setProjectFilter(filter)}
                      className={
                        projectFilter === filter
                          ? "project-filter active-filter"
                          : "project-filter"
                      }
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="project-grid">
                {projects
                  .filter(
                    (project) =>
                      projectFilter === "All" ||
                      project.category === projectFilter
                  )
                  .map((project) => (
                    <button
                      type="button"
                      className="project-card"
                      key={project.name}
                      onClick={() => setSelectedProject(project.name)}
                    >
                      <div className="project-card-top">
                        <span className="project-card-number">
                          {project.number} / 04
                        </span>

                        <span className="project-status">
                          <span className="status-dot" />
                          {project.status}
                        </span>
                      </div>

                      <div className={`project-visual preview-${project.number}`}>
                        {project.number === "01" && (
                          <div className="preview-trading">
                            <div className="pv-top">
                              <span>FX JOURNAL</span>
                              <span className="pv-green">● LIVE UI</span>
                            </div>
                            <div className="pv-pair">EUR/USD <span>1.08452</span></div>
                            <div className="pv-chart">
                              <div className="pv-bars">
                                {[35, 48, 40, 62, 51, 72, 58, 82, 68, 90, 77, 60, 85, 96, 70, 88, 105, 90].map((h, i) => (
                                  <span key={i} style={{height: `${h}px`}} className={i % 3 === 0 ? "pv-red" : "pv-green-bar"} />
                                ))}
                              </div>
                              <div className="pv-chart-line" />
                            </div>
                            <div className="pv-trading-footer">
                              <div><small>WIN RATE</small><strong>--%</strong></div>
                              <div><small>RISK / REWARD</small><strong>1:2.5</strong></div>
                              <div><small>TRADES</small><strong>--</strong></div>
                            </div>
                          </div>
                        )}

                        {project.number === "02" && (
                          <div className="pv-launcher">
                            <div className="pv-phone">
                              <div className="pv-phone-notch" />
                              <div className="pv-phone-time">09:41</div>
                              <div className="pv-phone-weather">☼ <span>27°</span></div>
                              <div className="pv-phone-date">Sunday, November 29</div>
                              <div className="pv-app-grid">
                                {["◉", "✉", "⌘", "◈", "▣", "◌", "△", "⊙"].map((icon, i) => (
                                  <div key={i} className={`pv-app-icon app-${i}`}>{icon}</div>
                                ))}
                              </div>
                              <div className="pv-phone-dock">
                                <span>◉</span><span>⌕</span><span>▣</span><span>◈</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {project.number === "03" && (
                          <div className="pv-store">
                            <div className="pv-store-top">
                              <span>JH.</span>
                              <span>SHOP&nbsp; &nbsp; BAG ↗</span>
                            </div>
                            <div className="pv-store-heading">
                              <small>CURATED FOR YOU</small>
                              <strong>Everyday.<br/>Elevated.</strong>
                            </div>
                            <div className="pv-store-products">
                              <div className="pv-product pv-product-one">
                                <div className="pv-product-shape">◒</div>
                                <small>ESSENTIALS</small>
                              </div>
                              <div className="pv-product pv-product-two">
                                <div className="pv-product-shape">◈</div>
                                <small>COLLECTION</small>
                              </div>
                            </div>
                            <div className="pv-store-bottom">DISCOVER THE COLLECTION&nbsp; ↗</div>
                          </div>
                        )}

                        {project.number === "04" && (
                          <div className="pv-portfolio">
                            <div className="pv-portfolio-nav">
                              <span>M.</span>
                              <span>ABOUT&nbsp; WORK&nbsp; CONTACT</span>
                            </div>
                            <div className="pv-portfolio-main">
                              <small>CREATIVE DEVELOPER</small>
                              <strong>THINK.<br/><em>BUILD.</em><br/>CREATE.</strong>
                              <div className="pv-portfolio-line" />
                              <span>DESIGNING DIGITAL EXPERIENCES</span>
                            </div>
                            <div className="pv-portfolio-bottom">
                              <span>PORTFOLIO / 2026</span>
                              <span>↗</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="project-card-content">
                        <span className="section-kicker">
                          {project.type}
                        </span>

                        <h2>{project.name}</h2>

                        <p>{project.description}</p>

                        <div className="tech-list">
                          {project.tech.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <div className="project-card-action">
                          <span>EXPLORE PROJECT</span>
                          <span className="project-arrow">↗</span>
                        </div>
                      </div>
                    </button>
                  ))}
              </div>

              <div className="project-archive-footer">
                <span>04 PROJECTS</span>
                <span>BUILT THROUGH EXPERIMENTATION</span>
              </div>
            </div>
          )}

          {/* TRADING */}

          {active === "trading" && (
            <div className="subpage trading-page">
              <span className="section-kicker">
                04 / FINANCIAL MARKETS
              </span>

              <h1 className="subpage-title">
                Process.
                <br />
                <span>Not prediction.</span>
              </h1>

              <p className="subpage-description">
                A space documenting my approach to markets,
                trading methodology, risk and continuous
                improvement.
              </p>

              <div className="trading-feature">
                <div className="trading-feature-top">
                  <span>TRADING PHILOSOPHY</span>
                  <span>01</span>
                </div>

                <h2>
                  Protect the capital.
                  <br />
                  Respect the risk.
                  <br />
                  <span>Trust the process.</span>
                </h2>
              </div>

              <div className="trading-grid">
                <div className="trading-box">
                  <span className="section-kicker">METHODOLOGY</span>
                  <h3>Structured analysis</h3>
                  <p>
                    My approach to market structure,
                    analysis and trade execution.
                  </p>
                </div>

                <div className="trading-box">
                  <span className="section-kicker">RISK</span>
                  <h3>Risk comes first</h3>
                  <p>
                    Decisions built around risk management
                    rather than unrealistic expectations.
                  </p>
                </div>

                <div className="trading-box">
                  <span className="section-kicker">JOURNAL</span>
                  <h3>Review & improve</h3>
                  <p>
                    Learning from documented trades,
                    mistakes, observations and patterns.
                  </p>
                </div>
              </div>

              <div className="data-disclaimer">
                <span className="status-dot" />
                PERFORMANCE DATA WILL ONLY BE DISPLAYED
                WHEN VERIFIED RECORDS ARE AVAILABLE.
              </div>
            </div>
          )}

          {/* JOURNEY */}

          {active === "journey" && (
            <div className="subpage">
              <span className="section-kicker">05 / JOURNEY</span>

              <h1 className="subpage-title">
                Still
                <br />
                <span>in progress.</span>
              </h1>

              <p className="subpage-description">
                This is not a fabricated success story.
                It&apos;s a record of the process.
              </p>

              <div className="journey-start">
                <div className="journey-line" />

                <div className="journey-entry">
                  <span className="journey-dot" />

                  <div>
                    <span className="section-kicker">
                      CURRENT CHAPTER
                    </span>

                    <h2>Building. Learning. Iterating.</h2>

                    <p>
                      Exploring software development,
                      Android applications, web technology,
                      trading and personal projects.
                    </p>
                  </div>
                </div>

                <div className="journey-entry">
                  <span className="journey-dot" />

                  <div>
                    <span className="section-kicker">
                      NEXT CHAPTER
                    </span>

                    <h2>Better products. Better process.</h2>

                    <p>
                      Deepening technical skills, refining
                      projects and building a stronger
                      foundation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CONTACT */}

          {active === "contact" && (
            <div className="section-content">
              <section className="contact-section">
                <div className="contact-header">
                  <span className="section-kicker">
                    06 / CONNECT
                  </span>

                  <h2>
                    Let&apos;s connect<span className="accent-dot">.</span>
                  </h2>

                  <p>
                    Find me across the internet.
                    <br />
                    Reach out, explore or follow what I&apos;m building.
                  </p>
                </div>

                <div className="social-buttons">
                  {/* GITHUB */}

                  <a
                    href="https://github.com/PK-249"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn github"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.418 2.865 8.163 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.607.069-.607 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.091-.647.35-1.088.636-1.339-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.338 4.695-4.566 4.942.359.31.678.92.678 1.855 0 1.338-.012 2.419-.012 2.749 0 .268.18.58.688.482C19.165 20.177 22 16.432 22 12.017 22 6.484 17.522 2 12 2z" />
                    </svg>
                    <span>GitHub</span>
                  </a>

                  {/* EMAIL */}

                  <a
                    href="mailto:muhammadismail249007@gmail.com"
                    className="social-btn email"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <span>Email</span>
                  </a>

                  {/* LINKEDIN */}

                  <a
                    href="https://linkedin.com/in/YOUR_USERNAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn linkedin"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.849 3.37-1.849 3.601 0 4.267 2.369 4.267 5.455v6.285zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.86V9h2.955v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>

                  {/* TELEGRAM */}

                  <a
                    href="https://t.me/Mudee24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn telegram"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M22 3 2 10.5l7 2.5 2.5 7L22 3zm-11 9 7-6-5.5 8.5L11 12z" />
                    </svg>
                    <span>Telegram</span>
                  </a>

                  {/* X */}

                  <a
                    href="https://x.com/Mudee24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn x-social"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.5l-5.1-6.663L5.3 22H2.04l7.61-8.7L1.5 2h6.67l4.61 6.06L18.244 2zm-1.14 18h1.8L6.57 3.9H4.64L17.104 20z" />
                    </svg>
                    <span>X</span>
                  </a>

                  {/* YOUTUBE */}

                  <a
                    href="https://youtube.com/@YOUR_USERNAME"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn youtube"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.376.55A3.016 3.016 0 0 0 .502 6.186C0 8.057 0 12 0 12s0 3.943.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.5 12 20.5 12 20.5s7.505 0 9.376-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.943 24 12 24 12s0-3.943-.502-5.814zM9.6 15.5v-7l6 3.5-6 3.5z" />
                    </svg>
                    <span>YouTube</span>
                  </a>

                  {/* DISCORD */}

                  <a
                    href="https://discord.com/users/Mudee24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn discord"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                    >
                      <path d="M20.317 4.369a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.445.866-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.078-.037A19.736 19.736 0 0 0 3.588 4.37a.07.07 0 0 0-.032.027C.533 8.873-.32 13.266.099 17.605a.082.082 0 0 0 .033.056 19.92 19.92 0 0 0 6.002 3.03.077.077 0 0 0 .084-.026c.461-.63.874-1.295 1.226-1.99a.076.076 0 0n-1.1-.106 13.1 13.1 0 0 0-1.872-.892.076.076 0 0 0-.008-.125c.126-.094.252-.19.372-.288a.074.074 0 0 0 .078-.01c3.926 1.795 8.18 1.795 12.06 0a.075.075 0 0n.079.01c.12.098.246.194.372.288a.076.076 0 0n-.008.125 12.94 12.94 0 0 0-1.873.892.076.076 0 0n-.041.106c.352.695.765 1.36 1.226 1.99a.077.077 0 0n.084.026 19.88 19.88 0 0 0 6.002-3.03.082.082 0 0n.033-.056c.5-5.02-.839-9.38-3.457-13.21a.07.07 0 0n-.032-.027z" />
                    </svg>
                    <span>Discord</span>
                  </a>
                </div>

              </section>
            </div>
          )}

        </div>
      </section>

      {/* PROJECT DETAILS */}

      {selectedProject && (
        <div
          className="overlay project-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const project = projects.find(
                (item) => item.name === selectedProject
              );

              if (!project) return null;

              const study = caseStudies[project.name];

              return (
                <>
                  <div className="project-modal-top">
                    <span className="section-kicker">
                      PROJECT / {project.number}
                    </span>
                    <button
                      className="close-button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                    >
                      ×
                    </button>
                  </div>

                  <div className="case-study">
                    <div className="project-modal-visual case-hero">
                      <span className="case-index">
                        PROJECT / {project.number}
                      </span>
                      <div className="case-hero-content">
                        <div className="case-eyebrow">{project.type}</div>
                        <h2>{project.name}</h2>
                        <p>{project.description}</p>
                      </div>
                      <div className="case-hero-bottom">
                        <span>CASE STUDY</span>
                        <span>{project.category.toUpperCase()}</span>
                      </div>
                    </div>

                    <div className="case-status-row">
                      <span className="status-dot" />
                      <span>{project.status}</span>
                      <span className="case-status-divider">/</span>
                      <span>{project.category}</span>
                    </div>

                    <section className="case-section">
                      <span className="case-label">01 / OVERVIEW</span>
                      <h3>Inside the project.</h3>
                      <p>{study.overview}</p>
                    </section>

                    <section className="case-section">
                      <span className="case-label">02 / THE PROBLEM</span>
                      <h3>Why it exists.</h3>
                      <p>{study.challenge}</p>
                    </section>

                    <section className="case-section">
                      <span className="case-label">03 / CAPABILITIES</span>
                      <h3>What it does.</h3>
                      <div className="case-feature-list">
                        {study.features.map((feature, i) => (
                          <div className="case-feature" key={feature}>
                            <span className="case-feature-number">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{feature}</span>
                            <span className="case-feature-arrow">↗</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="case-section">
                      <span className="case-label">04 / ARCHITECTURE</span>
                      <h3>Under the hood.</h3>
                      <p>{study.architecture}</p>
                      <div className="tech-list case-tech">
                        {project.tech.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </section>

                    <section className="case-section case-roadmap">
                      <span className="case-label">05 / NEXT ITERATION</span>
                      <h3>Where it's going.</h3>
                      {study.next.map((item, i) => (
                        <div className="case-roadmap-item" key={item}>
                          <span>{String(i + 1).padStart(2, "0")}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </section>
                  </div>

                  <button
                    className="project-modal-close"
                    onClick={() => setSelectedProject(null)}
                  >
                    CLOSE CASE STUDY <span>×</span>
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* MOBILE NAV */}

      <nav className="mobile-nav">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => navigate(section.id)}
            className={active === section.id ? "mobile-active" : ""}
          >
            <span>{section.icon}</span>
            <small>{section.label}</small>
          </button>
        ))}
      </nav>

      {/* CUSTOMIZATION */}

      {customize && (
        <div
          className="overlay"
          onClick={() => setCustomize(false)}
        >
          <div
            className="custom-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="panel-header">
              <div>
                <span className="section-kicker">
                  PERSONALIZATION
                </span>
                <h2>Customize.</h2>
              </div>

              <button
                className="close-button"
                onClick={() => setCustomize(false)}
              >
                ×
              </button>
            </div>

            <div className="custom-section">
              <h3>Accent colour</h3>
              <p>Choose the interface highlight.</p>

              <div className="accent-options">
                {accents.map((color) => (
                  <button
                    key={color.name}
                    className={`accent-option ${
                      accent === color.value ? "accent-selected" : ""
                    }`}
                    onClick={() => setAccent(color.value)}
                    aria-label={color.name}
                    title={color.name}
                  >
                    <span
                      style={{ backgroundColor: color.value }}
                    />
                    {accent === color.value && <b>✓</b>}
                  </button>
                ))}
              </div>
            </div>

            <div className="custom-preview">
              <span>LIVE PREVIEW</span>
              <div className="preview-button">
                INTERFACE ACCENT <span>↗</span>
              </div>
            </div>

            <button
              className="reset-custom"
              onClick={() => setAccent("#B7F36B")}
            >
              RESET DEFAULT
            </button>
          </div>
        </div>
      )}

      {/* COMMAND MENU */}

      {command && (
        <div
          className="overlay command-overlay"
          onClick={() => setCommand(false)}
        >
          <div
            className="command-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="command-search">
              <span>⌕</span>

              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Where do you want to go?"
              />

              <button onClick={() => setCommand(false)}>
                ESC
              </button>
            </div>

            <div className="command-results">
              <span className="section-kicker">
                NAVIGATION
              </span>

              {filtered.map((section) => (
                <button
                  key={section.id}
                  onClick={() => navigate(section.id)}
                >
                  <span>{section.icon}</span>
                  {section.label}
                  <span className="command-arrow">↗</span>
                </button>
              ))}

              {filtered.length === 0 && (
                <div className="command-empty">
                  No matching destinations.
                </div>
              )}
            </div>

            <div className="command-footer">
              QUICK NAVIGATION <span>POWERED BY YOUR KEYBOARD</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
