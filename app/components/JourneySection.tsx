"use client";

import { ArrowUpRight } from "lucide-react";
import { journeyChapters, type SectionId } from "../data/portfolio";
import { RevealBlock, ViewportReveal } from "./MotionPrimitives";

export default function JourneySection({
  onNavigate,
}: {
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <div className="subpage">
      <RevealBlock>
        <span className="section-kicker">05 / JOURNEY</span>

        <h1 className="subpage-title">
          Still
          <br />
          <span>in progress.</span>
        </h1>

        <p className="subpage-description">
          This is not a fabricated success story. It&apos;s a record of the
          process.
        </p>
      </RevealBlock>

      <div className="journey-start">
        <div className="journey-line" aria-hidden="true" />

        {journeyChapters.map((chapter, index) => (
          <ViewportReveal key={chapter.kicker} delay={index * 0.08}>
            <article className="journey-entry">
              <div className="journey-node-col">
                <span
                  className={`journey-dot ${
                    index === 0 ? "journey-dot-active" : ""
                  }`}
                />
              </div>

              <div className="journey-card">
                <div className="journey-card-head">
                  <span className="section-kicker">
                    {chapter.index} {"//"} {chapter.kicker}
                  </span>
                  <span
                    className={`tone-pill ${
                      index === 0 ? "tone-lime" : "tone-violet"
                    }`}
                  >
                    {chapter.status}
                  </span>
                </div>

                <h2>{chapter.title}</h2>
                <p>{chapter.description}</p>

                <div className="journey-tags">
                  {chapter.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          </ViewportReveal>
        ))}
      </div>

      <ViewportReveal>
        <div className="bottom-banner">
          <div>
            <span className="section-kicker">OPEN TO CONVERSATIONS</span>
            <h2>Follow the work or get in touch.</h2>
          </div>

          <button
            type="button"
            className="banner-button"
            onClick={() => onNavigate("contact")}
          >
            <span>DIRECT CHANNELS</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </ViewportReveal>
    </div>
  );
}
