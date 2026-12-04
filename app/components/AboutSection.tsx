"use client";

import { Cpu, Globe, Terminal } from "lucide-react";
import { toolkitGroups } from "../data/portfolio";
import { RevealBlock, ViewportReveal } from "./MotionPrimitives";

export default function AboutSection() {
  return (
    <div className="subpage">
      <RevealBlock>
        <span className="section-kicker">02 / IDENTITY</span>

        <h1 className="subpage-title">
          A mind that
          <br />
          <span>doesn&apos;t sit still.</span>
        </h1>
      </RevealBlock>

      <div className="about-layout">
        <ViewportReveal>
          <div className="about-profile">
            <div className="about-profile-top">
              <div className="profile-monogram">
                M<span>.</span>
              </div>
              <span className="tone-pill tone-lime">MONOLITH</span>
            </div>

            <div className="profile-label">PERSONAL PROFILE</div>
            <h2>
              Curiosity
              <br />
              is the starting point.
            </h2>

            <div className="about-disciplines">
              <div>
                <small>DISCIPLINE 01</small>
                <strong>Software Engineering</strong>
              </div>
              <div>
                <small>DISCIPLINE 02</small>
                <strong>Financial Markets</strong>
              </div>
            </div>
          </div>
        </ViewportReveal>

        <ViewportReveal delay={0.08}>
          <div className="about-copy">
            <div className="about-copy-head">
              <span className="section-kicker">MANIFESTO</span>
              <h2>Who am I?</h2>
            </div>

            <p>
              I&apos;m interested in building useful digital products,
              understanding technology and learning how financial markets
              behave.
            </p>

            <p>
              I approach things through experimentation. I don&apos;t want to
              merely consume technology. I want to understand it, build with it,
              break things, fix them and improve.
            </p>

            <p>
              My journey is ongoing. This space reflects what I&apos;m working
              on, what I&apos;m learning and what I have actually accomplished.
            </p>
          </div>
        </ViewportReveal>
      </div>

      <ViewportReveal>
        <div className="section-heading">
          <div>
            <span className="section-kicker">TOOLKIT</span>
            <h2>Skills &amp; technologies.</h2>
          </div>
          <span className="section-number">08 CORE TOOLS</span>
        </div>
      </ViewportReveal>

      <div className="toolkit-groups">
        {toolkitGroups.map((group, idx) => (
          <ViewportReveal key={group.title} delay={idx * 0.06}>
            <article className={`toolkit-card tone-${group.tone}`}>
              <div className="toolkit-card-head">
                <span className="section-kicker">
                  {group.code} {"//"} {group.title.toUpperCase()}
                </span>
                <span className="toolkit-icon">
                  {group.tone === "cyan" ? (
                    <Cpu size={15} />
                  ) : group.tone === "lime" ? (
                    <Globe size={15} />
                  ) : (
                    <Terminal size={15} />
                  )}
                </span>
              </div>

              <p className="toolkit-caption">{group.caption}</p>

              <div className="skills-grid">
                {group.skills.map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="status-dot" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </article>
          </ViewportReveal>
        ))}
      </div>
    </div>
  );
}
