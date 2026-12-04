"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ACCENT_STORAGE_KEY,
  accents,
  DEFAULT_ACCENT,
  type SectionId,
} from "./data/portfolio";
import AboutSection from "./components/AboutSection";
import CommandPalette from "./components/CommandPalette";
import ContactSection from "./components/ContactSection";
import CustomizeModal from "./components/CustomizeModal";
import DevelopmentSection from "./components/DevelopmentSection";
import JourneySection from "./components/JourneySection";
import {
  MONOLITH_EASE,
  MonolithMotionProvider,
} from "./components/MotionPrimitives";
import { MobileNav, Sidebar, Topbar } from "./components/NavigationChrome";
import OverviewSection from "./components/OverviewSection";
import ProjectModal from "./components/ProjectModal";
import TradingSection from "./components/TradingSection";

function applyAccentTokens(accentValue: string) {
  const match = accents.find((item) => item.value === accentValue) ?? accents[0];
  document.documentElement.style.setProperty("--accent", match.value);
  document.documentElement.style.setProperty("--accent-rgb", match.rgb);
}

const ACCENT_EVENT = "monolith-accent-change";

function subscribeAccent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ACCENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ACCENT_EVENT, callback);
  };
}

function getAccentSnapshot() {
  try {
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (saved && accents.some((item) => item.value === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsers.
  }
  return DEFAULT_ACCENT;
}

export default function Home() {
  const [active, setActive] = useState<SectionId>("overview");
  const accent = useSyncExternalStore(
    subscribeAccent,
    getAccentSnapshot,
    () => DEFAULT_ACCENT
  );
  const [customize, setCustomize] = useState(false);
  const [command, setCommand] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    applyAccentTokens(accent);
  }, [accent]);

  const handleSelectAccent = useCallback((value: string) => {
    applyAccentTokens(value);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, value);
      window.dispatchEvent(new Event(ACCENT_EVENT));
    } catch {
      // Ignore storage write errors.
    }
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommand((prev) => !prev);
      }

      if (e.key === "Escape") {
        setCommand(false);
        setCustomize(false);
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navigate = useCallback((id: SectionId) => {
    setActive(id);
    setCommand(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <MonolithMotionProvider>
      <main className="shell">
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <div className="ambient ambient-three" aria-hidden="true" />
        <div className="background-grid" aria-hidden="true" />

        <Sidebar
          active={active}
          onNavigate={navigate}
          onOpenCustomize={() => setCustomize(true)}
        />

        <section className="main-area">
          <Topbar
            active={active}
            onOpenCommand={() => setCommand(true)}
            onOpenCustomize={() => setCustomize(true)}
            onNavigateOverview={() => navigate("overview")}
          />

          <div className="content">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: MONOLITH_EASE }}
              >
                {active === "overview" && (
                  <OverviewSection
                    onNavigate={navigate}
                    onSelectProject={setSelectedProject}
                  />
                )}

                {active === "about" && <AboutSection />}

                {active === "development" && (
                  <DevelopmentSection onSelectProject={setSelectedProject} />
                )}

                {active === "trading" && (
                  <TradingSection
                    onNavigate={navigate}
                    onSelectProject={setSelectedProject}
                  />
                )}

                {active === "journey" && <JourneySection onNavigate={navigate} />}

                {active === "contact" && <ContactSection />}
              </motion.div>
            </AnimatePresence>

            <footer className="footer">
              <div className="footer-left">
                <span className="footer-mark">
                  M<span>.</span>
                </span>
                <span>MONOLITH // SOFTWARE &amp; FINANCIAL MARKETS</span>
              </div>
              <div className="footer-right">
                <span>BUILT WITH NEXT.JS · TYPESCRIPT</span>
              </div>
            </footer>
          </div>
        </section>

        <MobileNav active={active} onNavigate={navigate} />

        <ProjectModal
          selectedProject={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <CustomizeModal
          open={customize}
          accent={accent}
          onSelectAccent={handleSelectAccent}
          onClose={() => setCustomize(false)}
        />

        <CommandPalette
          open={command}
          onClose={() => setCommand(false)}
          onNavigate={navigate}
          onSelectProject={setSelectedProject}
          onOpenCustomize={() => setCustomize(true)}
          onSelectAccent={handleSelectAccent}
        />
      </main>
    </MonolithMotionProvider>
  );
}
