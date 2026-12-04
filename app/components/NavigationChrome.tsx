"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Code2,
  Compass,
  Hexagon,
  Mail,
  Palette,
  Search,
  TrendingUp,
  User,
} from "lucide-react";
import { sections, type SectionId } from "../data/portfolio";
import { MONOLITH_EASE } from "./MotionPrimitives";

export function SectionIcon({
  id,
  size = 16,
}: {
  id: SectionId;
  size?: number;
}) {
  switch (id) {
    case "overview":
      return <Hexagon size={size} strokeWidth={1.75} />;
    case "about":
      return <User size={size} strokeWidth={1.75} />;
    case "development":
      return <Code2 size={size} strokeWidth={1.75} />;
    case "trading":
      return <TrendingUp size={size} strokeWidth={1.75} />;
    case "journey":
      return <Compass size={size} strokeWidth={1.75} />;
    case "contact":
      return <Mail size={size} strokeWidth={1.75} />;
  }
}

function TelemetryClock() {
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

  return <span className="clock-value">{time || "--:--:--"}</span>;
}

export function Sidebar({
  active,
  onNavigate,
  onOpenCustomize,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenCustomize: () => void;
}) {
  return (
    <aside className="sidebar" aria-label="Primary workspace navigation">
      <button
        type="button"
        className="brand"
        onClick={() => onNavigate("overview")}
      >
        <div className="brand-symbol">
          M<span>.</span>
        </div>
        <div className="brand-copy">
          <div className="brand-name">MONOLITH</div>
          <div className="brand-caption">DEV // MARKETS OS</div>
        </div>
      </button>

      <div className="sidebar-label">WORKSPACE INDEX</div>

      <nav className="navigation">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <button
              type="button"
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className={`nav-item ${isActive ? "nav-active" : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="nav-active-bg"
                  transition={{ duration: 0.32, ease: MONOLITH_EASE }}
                />
              )}
              <span className="nav-icon">
                <SectionIcon id={section.id} size={16} />
              </span>
              <span className="nav-label">{section.label}</span>
              <span className="nav-code">{section.code}</span>
              {isActive && (
                <motion.span
                  layoutId="sidebar-active-bar"
                  className="nav-indicator"
                  transition={{ duration: 0.32, ease: MONOLITH_EASE }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="status-card">
          <div className="status-heading">
            <span className="status-dot" />
            <span>DUAL ENGINE ACTIVE</span>
          </div>

          <p className="status-mantra">
            Engineering systems.
            <br />
            Studying price.
            <br />
            Refining edge.
          </p>

          <div className="status-badges">
            <span className="badge-cyan">DEV</span>
            <span className="badge-violet">TRADING</span>
          </div>

          <div className="status-footer">
            <span>MONOLITH CORE</span>
            <span>01 / 01</span>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-customize"
          onClick={onOpenCustomize}
        >
          <Palette size={15} />
          <span>Customize accent</span>
          <span className="customize-dot" />
        </button>

        <div className="sidebar-version">
          DESIGNED &amp; ENGINEERED
          <br />
          DEV + FINANCIAL MARKETS.
        </div>
      </div>
    </aside>
  );
}

export function Topbar({
  active,
  onOpenCommand,
  onOpenCustomize,
  onNavigateOverview,
}: {
  active: SectionId;
  onOpenCommand: () => void;
  onOpenCustomize: () => void;
  onNavigateOverview: () => void;
}) {
  const current = sections.find((s) => s.id === active);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-brand-mark"
          onClick={onNavigateOverview}
          aria-label="Go to Overview"
        >
          M<span>.</span>
        </button>

        <div className="breadcrumb">
          <span className="breadcrumb-root">MONOLITH</span>
          <span className="breadcrumb-slash">/</span>
          <span className="breadcrumb-current">
            {current?.label.toUpperCase()}
          </span>
          <span className="breadcrumb-tagline">{current?.tagline}</span>
        </div>
      </div>

      <div className="topbar-right">
        <div className="clock-box" title="Local device time">
          <Activity size={12} className="clock-icon" />
          <span className="clock-label">LOCAL</span>
          <TelemetryClock />
        </div>

        <button
          type="button"
          className="topbar-icon-btn"
          onClick={onOpenCustomize}
          aria-label="Customize accent colour"
          title="Customize interface accent"
        >
          <Palette size={15} />
          <span className="topbar-customize-label">Theme</span>
        </button>

        <button
          type="button"
          className="command-button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
        >
          <Search size={14} />
          <span className="command-text">Command</span>
          <kbd>⌘K</kbd>
        </button>
      </div>
    </header>
  );
}

export function MobileNav({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {sections.map((section) => {
        const isActive = active === section.id;
        return (
          <button
            type="button"
            key={section.id}
            onClick={() => onNavigate(section.id)}
            className={isActive ? "mobile-active" : ""}
            aria-current={isActive ? "page" : undefined}
          >
            {isActive && (
              <motion.span
                layoutId="mobile-active-pill"
                className="mobile-active-pill"
                transition={{ duration: 0.28, ease: MONOLITH_EASE }}
              />
            )}
            <span className="mobile-nav-icon">
              <SectionIcon id={section.id} size={16} />
            </span>
            <small>{section.label}</small>
          </button>
        );
      })}
    </nav>
  );
}
