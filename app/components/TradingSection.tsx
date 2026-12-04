"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import {
  tradingPillars,
  tradingProtocols,
  type SectionId,
} from "../data/portfolio";
import { MONOLITH_EASE, RevealBlock, ViewportReveal } from "./MotionPrimitives";

type MarketSession = {
  name: string;
  window: string;
  active: boolean;
};

function getUtcMarketSessions(now: Date): MarketSession[] {
  const day = now.getUTCDay();
  const isWeekend = day === 0 || day === 6;
  const hour = now.getUTCHours();

  return [
    {
      name: "TOKYO",
      window: "00:00–09:00 UTC",
      active: !isWeekend && hour >= 0 && hour < 9,
    },
    {
      name: "LONDON",
      window: "08:00–17:00 UTC",
      active: !isWeekend && hour >= 8 && hour < 17,
    },
    {
      name: "NEW YORK",
      window: "13:00–22:00 UTC",
      active: !isWeekend && hour >= 13 && hour < 22,
    },
  ];
}

export default function TradingSection({
  onNavigate,
  onSelectProject,
}: {
  onNavigate: (id: SectionId) => void;
  onSelectProject: (name: string) => void;
}) {
  const [activeProtocol, setActiveProtocol] = useState(tradingProtocols[0].id);
  const [utcNow, setUtcNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setUtcNow(new Date());
    const initial = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(id);
    };
  }, []);

  const sessions = utcNow ? getUtcMarketSessions(utcNow) : [];
  const utcClock = utcNow
    ? new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      }).format(utcNow)
    : "--:--";

  const currentProtocol =
    tradingProtocols.find((p) => p.id === activeProtocol) ??
    tradingProtocols[0];

  return (
    <div className="subpage trading-page">
      <RevealBlock>
        <div className="trading-terminal-strip">
          <div className="terminal-strip-left">
            <span className="status-dot" />
            <span>DESK // FINANCIAL MARKETS</span>
          </div>

          <div className="terminal-sessions">
            {sessions.map((s) => (
              <span
                key={s.name}
                className={`session-chip ${s.active ? "session-open" : ""}`}
                title={s.window}
              >
                <span className="session-indicator" />
                {s.name}
              </span>
            ))}
            <span className="terminal-utc">
              <Clock size={11} /> {utcClock} UTC
            </span>
          </div>
        </div>

        <span className="section-kicker">04 / FINANCIAL MARKETS</span>

        <h1 className="subpage-title">
          Process.
          <br />
          <span>Not prediction.</span>
        </h1>

        <p className="subpage-description">
          A space documenting my approach to markets, trading methodology, risk
          and continuous improvement.
        </p>
      </RevealBlock>

      <ViewportReveal>
        <div className="trading-feature">
          <div className="trading-feature-top">
            <span>TRADING PHILOSOPHY // CORE MANDATE</span>
            <span className="tone-pill tone-violet">CAPITAL FIRST</span>
          </div>

          <div className="trading-feature-grid">
            <h2>
              Protect the capital.
              <br />
              Respect the risk.
              <br />
              <span>Trust the process.</span>
            </h2>

            <div className="trading-telemetry-box">
              <div className="telemetry-row">
                <span>PERFORMANCE LEDGER</span>
                <strong>UNVERIFIED / HIDDEN</strong>
              </div>
              <div className="telemetry-row">
                <span>PRIMARY TOOL</span>
                <button
                  type="button"
                  className="telemetry-link"
                  onClick={() => {
                    onNavigate("development");
                    onSelectProject("FX Journal");
                  }}
                >
                  FX JOURNAL <ArrowUpRight size={13} />
                </button>
              </div>
              <div className="telemetry-row">
                <span>OPERATING BIAS</span>
                <strong>RISK-DEFINED EXECUTION</strong>
              </div>
            </div>
          </div>
        </div>
      </ViewportReveal>

      <div className="trading-grid">
        {tradingPillars.map((pillar, index) => (
          <ViewportReveal key={pillar.kicker} delay={index * 0.06}>
            <article className={`trading-box tone-${pillar.tone}`}>
              <div className="trading-box-head">
                <span className="section-kicker">
                  {pillar.code} {"//"} {pillar.kicker}
                </span>
                <span className="trading-box-icon">
                  {pillar.tone === "cyan" ? (
                    <SlidersHorizontal size={15} />
                  ) : pillar.tone === "lime" ? (
                    <ShieldCheck size={15} />
                  ) : (
                    <BookOpen size={15} />
                  )}
                </span>
              </div>

              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>

              <div className="trading-box-foot">{pillar.focus}</div>
            </article>
          </ViewportReveal>
        ))}
      </div>

      <ViewportReveal>
        <section className="protocol-panel">
          <div className="protocol-header">
            <div>
              <span className="section-kicker">EXECUTION FRAMEWORK</span>
              <h3>Operating protocol.</h3>
            </div>

            <div className="protocol-tabs" role="tablist" aria-label="Trading protocol stages">
              {tradingProtocols.map((protocol) => {
                const isActive = protocol.id === activeProtocol;
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    key={protocol.id}
                    onClick={() => setActiveProtocol(protocol.id)}
                    className={`protocol-tab ${
                      isActive ? "protocol-tab-active" : ""
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="protocol-active-pill"
                        className="protocol-tab-bg"
                        transition={{ duration: 0.25, ease: MONOLITH_EASE }}
                      />
                    )}
                    <span>{protocol.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentProtocol.id}
              className="protocol-body"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: MONOLITH_EASE }}
            >
              <h4>{currentProtocol.title}</h4>
              <div className="protocol-list">
                {currentProtocol.checklist.map((rule, idx) => (
                  <div className="protocol-rule" key={rule}>
                    <span className="protocol-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p>{rule}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </ViewportReveal>

      <div className="data-disclaimer">
        <ShieldAlert size={16} className="disclaimer-icon" />
        <span>
          PERFORMANCE DATA WILL ONLY BE DISPLAYED WHEN VERIFIED RECORDS ARE
          AVAILABLE.
        </span>
      </div>
    </div>
  );
}
