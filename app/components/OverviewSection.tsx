"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Code2, Compass, TrendingUp } from "lucide-react";
import { projects, type SectionId } from "../data/portfolio";
import FeaturedProject from "./FeaturedProject";
import HeroSection from "./HeroSection";
import { ViewportReveal } from "./MotionPrimitives";

const GitHubShowcase = dynamic(() => import("./GitHubShowcase"), {
  loading: () => (
    <div className="github-loading-placeholder">
      <span className="status-dot" />
      <span>LOADING GITHUB INTELLIGENCE...</span>
    </div>
  ),
});

export default function OverviewSection({
  onNavigate,
  onSelectProject,
}: {
  onNavigate: (id: SectionId) => void;
  onSelectProject: (name: string) => void;
}) {
  return (
    <div className="overview-flow">
      <HeroSection onNavigate={onNavigate} />

      <ViewportReveal>
        <div className="section-heading">
          <div>
            <span className="section-kicker">01 / ARCHITECTURE</span>
            <h2>Inside my world.</h2>
          </div>
          <span className="section-number">01 — 04</span>
        </div>
      </ViewportReveal>

      <div className="bento-grid">
        {/* 01 IDENTITY - WIDE */}
        <ViewportReveal className="bento-span-7" delay={0.04}>
          <article className="overview-card identity-card">
            <div className="card-topline">
              <span>01 // IDENTITY</span>
              <span className="tone-pill tone-lime">DUAL DISCIPLINE</span>
            </div>

            <div className="identity-card-body">
              <div className="identity-avatar">
                M<span>.</span>
              </div>

              <div className="identity-copy">
                <h3>
                  More than
                  <br />
                  one discipline<span>.</span>
                </h3>

                <p>
                  I explore the intersection of software, technology, financial
                  markets and creative problem-solving.
                </p>

                <button
                  type="button"
                  className="text-link"
                  onClick={() => onNavigate("about")}
                >
                  <span>DISCOVER WHO I AM</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </article>
        </ViewportReveal>

        {/* 02 FOCUS AREAS */}
        <ViewportReveal className="bento-span-5" delay={0.08}>
          <article className="overview-card focus-card">
            <div className="card-topline">
              <span>02 // FOCUS AREAS</span>
              <span className="tone-pill tone-cyan">ACTIVE</span>
            </div>

            <div className="focus-list">
              <button
                type="button"
                className="focus-item"
                onClick={() => onNavigate("development")}
              >
                <div className="focus-icon focus-icon-cyan">
                  <Code2 size={17} />
                </div>
                <div className="focus-copy">
                  <h3>Development</h3>
                  <p>Apps · Web · Digital products</p>
                </div>
                <ArrowUpRight size={16} className="focus-arrow" />
              </button>

              <button
                type="button"
                className="focus-item"
                onClick={() => onNavigate("trading")}
              >
                <div className="focus-icon focus-icon-violet">
                  <TrendingUp size={17} />
                </div>
                <div className="focus-copy">
                  <h3>Trading</h3>
                  <p>Markets · Analysis · Discipline</p>
                </div>
                <ArrowUpRight size={16} className="focus-arrow" />
              </button>

              <button
                type="button"
                className="focus-item"
                onClick={() => onNavigate("journey")}
              >
                <div className="focus-icon focus-icon-lime">
                  <Compass size={17} />
                </div>
                <div className="focus-copy">
                  <h3>Learning</h3>
                  <p>Research · Experimentation</p>
                </div>
                <ArrowUpRight size={16} className="focus-arrow" />
              </button>
            </div>
          </article>
        </ViewportReveal>

        {/* 03 SELECTED PROJECTS */}
        <ViewportReveal className="bento-span-6" delay={0.1}>
          <article className="overview-card projects-card">
            <div className="card-topline">
              <span>03 // SELECTED PROJECTS</span>
              <span>CASE STUDIES</span>
            </div>

            <div className="mini-project-list">
              {projects.slice(0, 3).map((project) => (
                <button
                  type="button"
                  className="mini-project"
                  key={project.name}
                  onClick={() => {
                    onNavigate("development");
                    onSelectProject(project.name);
                  }}
                >
                  <span className="mini-project-number">
                    {project.number}
                  </span>

                  <div className="mini-project-copy">
                    <h3>{project.name}</h3>
                    <span>
                      {project.type} · {project.category.toUpperCase()}
                    </span>
                  </div>

                  <ArrowUpRight size={15} className="mini-project-arrow" />
                </button>
              ))}
            </div>

            <button
              type="button"
              className="text-link"
              onClick={() => onNavigate("development")}
            >
              <span>ALL PROJECTS</span>
              <ArrowUpRight size={15} />
            </button>
          </article>
        </ViewportReveal>

        {/* 04 PERSONAL PHILOSOPHY */}
        <ViewportReveal className="bento-span-6" delay={0.14}>
          <article className="overview-card philosophy-card">
            <div className="card-topline">
              <span>04 // PERSONAL PHILOSOPHY</span>
              <span className="tone-pill tone-violet">MANIFESTO</span>
            </div>

            <div className="philosophy-body">
              <div className="philosophy-mark" aria-hidden="true">
                “
              </div>

              <h3>
                The goal isn&apos;t
                <br />
                to look capable.
                <br />
                <span>It&apos;s to become capable.</span>
              </h3>
            </div>

            <div className="philosophy-footer">
              <span>PROCESS OVER APPEARANCE</span>
              <span className="philosophy-infinity">∞</span>
            </div>
          </article>
        </ViewportReveal>
      </div>

      <FeaturedProject />

      <GitHubShowcase />

      <ViewportReveal>
        <div className="bottom-banner">
          <div>
            <span className="section-kicker">WANT TO EXPLORE FURTHER?</span>
            <h2>There&apos;s more beneath the surface.</h2>
          </div>

          <button
            type="button"
            className="banner-button"
            onClick={() => onNavigate("journey")}
          >
            <span>EXPLORE THE JOURNEY</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </ViewportReveal>
    </div>
  );
}
