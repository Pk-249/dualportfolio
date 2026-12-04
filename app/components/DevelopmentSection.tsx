"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Smartphone, Terminal } from "lucide-react";
import { projects, type ProjectItem } from "../data/portfolio";
import { MONOLITH_EASE, RevealBlock } from "./MotionPrimitives";

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.number === "01") {
    return (
      <div className="preview-trading">
        <div className="pv-top">
          <span>FX JOURNAL // TERMINAL</span>
          <span className="pv-cyan">● KOTLIN + ROOM</span>
        </div>

        <div className="pv-pair-row">
          <div className="pv-pair">
            EUR/USD <span>1.08452</span>
          </div>
          <span className="pv-session-tag">SESSION LOG</span>
        </div>

        <div className="pv-chart">
          <div className="pv-bars">
            {[32, 46, 38, 58, 49, 70, 54, 78, 64, 88, 74, 58, 82, 92, 68, 84, 98, 86].map(
              (h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={i % 3 === 0 ? "pv-bar-violet" : "pv-bar-cyan"}
                />
              )
            )}
          </div>
          <div className="pv-chart-line" />
        </div>

        <div className="pv-trading-footer">
          <div>
            <small>WIN RATE</small>
            <strong>--%</strong>
          </div>
          <div>
            <small>TARGET R:R</small>
            <strong>1:2.5</strong>
          </div>
          <div>
            <small>RECORDS</small>
            <strong>LOCAL DB</strong>
          </div>
        </div>
      </div>
    );
  }

  if (project.number === "02") {
    return (
      <div className="pv-launcher">
        <div className="pv-phone">
          <div className="pv-phone-notch" />
          <div className="pv-phone-status">
            <span>09:41</span>
            <span>5G · 98%</span>
          </div>
          <div className="pv-phone-widget">
            <div className="pv-phone-time">09:41</div>
            <div className="pv-phone-date">CUSTOM GESTURE HOME</div>
          </div>
          <div className="pv-app-grid">
            {["FX", "DEV", "TERM", "SYS", "CAL", "WEB", "DOC", "CFG"].map(
              (label, i) => (
                <div key={label} className={`pv-app-icon app-${i}`}>
                  <span>{label}</span>
                </div>
              )
            )}
          </div>
          <div className="pv-phone-dock">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    );
  }

  if (project.number === "03") {
    return (
      <div className="pv-store">
        <div className="pv-store-top">
          <strong>
            JH<span>.</span>
          </strong>
          <span>SHOP · BAG (0)</span>
        </div>
        <div className="pv-store-heading">
          <small>SUPABASE STOREFRONT</small>
          <strong>
            Everyday.
            <br />
            Elevated.
          </strong>
        </div>
        <div className="pv-store-products">
          <div className="pv-product pv-product-one">
            <div className="pv-product-shape" />
            <small>ESSENTIALS</small>
          </div>
          <div className="pv-product pv-product-two">
            <div className="pv-product-shape" />
            <small>CURATED</small>
          </div>
        </div>
        <div className="pv-store-bottom">
          <span>COMMERCE WORKFLOW</span>
          <ArrowUpRight size={12} />
        </div>
      </div>
    );
  }

  return (
    <div className="pv-portfolio">
      <div className="pv-portfolio-nav">
        <strong>
          M<span>.</span>
        </strong>
        <span>MONOLITH // V2</span>
      </div>
      <div className="pv-portfolio-main">
        <small>DEV + MARKETS INTERFACE</small>
        <strong>
          THINK.
          <br />
          <em>BUILD.</em>
          <br />
          EXECUTE.
        </strong>
        <div className="pv-portfolio-line" />
        <span>CUSTOM ENGINE · GITHUB LIVE</span>
      </div>
      <div className="pv-portfolio-bottom">
        <span>NEXT.JS + TS</span>
        <ArrowUpRight size={12} />
      </div>
    </div>
  );
}

export default function DevelopmentSection({
  onSelectProject,
}: {
  onSelectProject: (name: string) => void;
}) {
  const [projectFilter, setProjectFilter] = useState("All");

  const visibleProjects = projects.filter(
    (project) => projectFilter === "All" || project.category === projectFilter
  );

  return (
    <div className="subpage projects-page">
      <RevealBlock>
        <span className="section-kicker">03 / DEVELOPMENT</span>
        <h1 className="subpage-title">
          Ideas into
          <br />
          <span>digital reality.</span>
        </h1>
        <p className="subpage-description">
          Projects, experiments and products built through curiosity and
          persistence. Click any build to inspect its full interactive case
          study.
        </p>
      </RevealBlock>

      <div className="projects-toolbar">
        <div className="projects-toolbar-label">
          <span className="status-dot" />
          <span>PROJECT ARCHIVE ({visibleProjects.length})</span>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {["All", "Android", "Web"].map((filter) => {
            const isSelected = projectFilter === filter;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`project-filter ${
                  isSelected ? "active-filter" : ""
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-active-bg"
                    transition={{ duration: 0.25, ease: MONOLITH_EASE }}
                  />
                )}
                <span className="filter-label">{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project, index) => {
          const isLead = projectFilter === "All" && index === 0;
          return (
            <motion.article
              layout
              key={project.name}
              className={`project-card tone-${project.accentTone} ${
                isLead ? "project-card-lead" : ""
              }`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
                ease: MONOLITH_EASE,
              }}
            >
              <div className="project-card-top">
                <span className="project-card-number">
                  {project.number} / 04 · {project.category.toUpperCase()}
                </span>

                <span className="project-status">
                  <span className="status-dot" />
                  {project.status}
                </span>
              </div>

              <div
                className={`project-visual preview-${project.number}`}
                onClick={() => onSelectProject(project.name)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project.name);
                  }
                }}
                aria-label={`Inspect ${project.name} preview`}
              >
                <ProjectPreview project={project} />
              </div>

              <div className="project-card-content">
                <div className="project-kicker-row">
                  <span className="section-kicker">{project.type}</span>
                  <span className="project-kind-icon">
                    {project.category === "Android" ? (
                      <Smartphone size={13} />
                    ) : project.number === "04" ? (
                      <Terminal size={13} />
                    ) : (
                      <Layers size={13} />
                    )}
                  </span>
                </div>

                <h2>{project.name}</h2>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <button
                    type="button"
                    className="project-card-action"
                    onClick={() => onSelectProject(project.name)}
                  >
                    <span>OPEN CASE STUDY</span>
                    <ArrowUpRight size={15} className="project-arrow" />
                  </button>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-repo-link"
                    >
                      <span>{project.repoLabel || "GITHUB"}</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div className="project-archive-footer">
        <span>04 PROJECTS DOCUMENTED</span>
        <span>BUILT THROUGH EXPERIMENTATION</span>
      </div>
    </div>
  );
}
