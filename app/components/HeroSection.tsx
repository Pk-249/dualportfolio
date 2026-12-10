"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, TrendingUp } from "lucide-react";
import type { SectionId } from "../data/portfolio";
import { MONOLITH_EASE } from "./MotionPrimitives";

function HeroCoreVisual({
  onNavigate,
}: {
  onNavigate: (id: SectionId) => void;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-120, 120], [7, -7]), {
    stiffness: 160,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-120, 120], [-7, 7]), {
    stiffness: 160,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="hero-core-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease: MONOLITH_EASE }}
    >
      <div className="hero-core-frame">
        <div className="hero-core-header">
          <span className="hero-core-tag">
            <Cpu size={12} />
            Mid.co // CORE MATRIX
          </span>
          <span className="hero-core-coords">SYS.01 · MKTS.02</span>
        </div>

        <div className="hero-orbital-canvas" aria-hidden="true">
          <motion.div
            className="orbital-ring orbital-ring-outer"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="orbital-ring orbital-ring-mid"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="orbital-ring orbital-ring-inner"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          />

          <svg
            className="core-waveform-svg"
            viewBox="0 0 280 120"
            fill="none"
          >
            <defs>
              <linearGradient id="monolithWave" x1="0" y1="0" x2="280" y2="0">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.85" />
                <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
                <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M0 78 H280 M0 42 H280 M70 0 V120 M140 0 V120 M210 0 V120"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
            <motion.path
              d="M 8 88 C 36 86, 48 56, 74 62 C 98 68, 112 34, 140 44 C 168 54, 182 22, 212 32 C 236 40, 252 18, 272 16"
              stroke="url(#monolithWave)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0.15, opacity: 0.5 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, ease: MONOLITH_EASE }}
            />
            <motion.circle
              cx="140"
              cy="44"
              r="4"
              fill="var(--accent)"
              animate={{ scale: [1, 1.45, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx="272" cy="16" r="3.5" fill="#A78BFA" />
            <circle cx="74" cy="62" r="3.5" fill="#22D3EE" />
          </svg>

          <div className="core-center-emblem">
            <span>M</span>
          </div>
        </div>

        <div className="hero-core-nodes">
          <button
            type="button"
            className="core-node core-node-cyan"
            onClick={() => onNavigate("development")}
          >
            <div className="core-node-head">
              <Code2 size={13} />
              <span>ENGINEERING</span>
            </div>
            <strong>Android · Web · Systems</strong>
            <small>Kotlin, Next.js, TypeScript</small>
          </button>

          <button
            type="button"
            className="core-node core-node-violet"
            onClick={() => onNavigate("trading")}
          >
            <div className="core-node-head">
              <TrendingUp size={13} />
              <span>FINANCIAL MARKETS</span>
            </div>
            <strong>Structure · Risk · Journal</strong>
            <small>Process over prediction</small>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroSection({
  onNavigate,
}: {
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <section className="hero">
      <div className="hero-meta">
        <span className="live-tag">
          <span className="status-dot" />
          Mid.co INTERFACE // ACTIVE
        </span>

        <div className="hero-discipline-pills">
          <span className="pill-cyan">SOFTWARE DEVELOPER</span>
          <span className="pill-violet">FINANCIAL MARKETS TRADER</span>
        </div>

        <span className="hero-index">001 — 006</span>
      </div>

      <div className="hero-layout">
        <div className="hero-copy-col">
          <motion.h1
            className="hero-headline"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 1 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.16, delayChildren: 0.08 }
              }
            }}
          >
            <motion.span
              className="hero-word-solid"
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: MONOLITH_EASE } }
              }}
            >THINK.</motion.span>

            <motion.span
              className="hero-word-accent"
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: MONOLITH_EASE } }
              }}
            >BUILD.</motion.span>

            <motion.span
              className="hero-outline"
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: MONOLITH_EASE } }
              }}
            >EXECUTE.</motion.span>
          </motion.h1>

          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: MONOLITH_EASE }}
          >
            <p className="hero-description">
              Developer. Trader. Curious mind.
              <br />
              Building things, studying markets and
              <br />
              figuring out how the world works.
            </p>

            <div className="hero-cta-group">
              <button
                type="button"
                className="hero-explore"
                onClick={() => onNavigate("development")}
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight size={17} />
              </button>

              <button
                type="button"
                className="hero-secondary-cta"
                onClick={() => onNavigate("trading")}
              >
                <span>TRADING DESK</span>
                <TrendingUp size={15} />
              </button>
            </div>
          </motion.div>
        </div>

        <HeroCoreVisual onNavigate={onNavigate} />
      </div>
    </section>
  );
}
