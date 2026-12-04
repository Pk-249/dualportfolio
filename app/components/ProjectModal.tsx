"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers, X } from "lucide-react";
import { caseStudies, projects, type CaseStudy, type ProjectItem } from "../data/portfolio";
import { MONOLITH_EASE } from "./MotionPrimitives";

type StudyTab = "overview" | "capabilities" | "architecture" | "roadmap";

function ProjectModalBody({
  project,
  study,
  onClose,
}: {
  project: ProjectItem;
  study: CaseStudy;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<StudyTab>("overview");

  return (
    <motion.div
      className="project-modal"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      initial={{ opacity: 0, x: 28, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.98 }}
      transition={{ duration: 0.28, ease: MONOLITH_EASE }}
    >
      <div className="project-modal-top">
        <span className="section-kicker">
          CASE STUDY {"//"} {project.number}
        </span>
        <button
          type="button"
          className="close-button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>
      </div>

      <div className="case-study">
        <div className={`project-modal-visual case-hero tone-${project.accentTone}`}>
          <div className="case-hero-top">
            <span className="case-index">PROJECT / {project.number}</span>
            <span className="case-status-pill">
              <span className="status-dot" />
              {project.status}
            </span>
          </div>

          <div className="case-hero-content">
            <div className="case-eyebrow">{project.type}</div>
            <h2 id="case-study-title">{project.name}</h2>
            <p>{project.description}</p>
          </div>

          <div className="case-hero-bottom">
            <span>{project.category.toUpperCase()}</span>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-github-pill"
              >
                <span>{project.repoLabel || "GITHUB"}</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>

        <div
          className="case-tabs"
          role="tablist"
          aria-label="Case study sections"
        >
          {(
            [
              { id: "overview", label: "01 Brief" },
              { id: "capabilities", label: "02 Capabilities" },
              { id: "architecture", label: "03 Stack" },
              { id: "roadmap", label: "04 Roadmap" },
            ] as const
          ).map((item) => {
            const activeTab = tab === item.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab}
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`case-tab ${activeTab ? "case-tab-active" : ""}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {tab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MONOLITH_EASE }}
            >
              <section className="case-section">
                <span className="case-label">01 / OVERVIEW</span>
                <h3>Inside the project.</h3>
                <p>{study.overview}</p>
                <p className="case-detail-sub">{project.details}</p>
              </section>

              <section className="case-section">
                <span className="case-label">02 / THE PROBLEM</span>
                <h3>Why it exists.</h3>
                <p>{study.challenge}</p>
              </section>
            </motion.div>
          )}

          {tab === "capabilities" && (
            <motion.div
              key="capabilities"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MONOLITH_EASE }}
            >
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
                      <ArrowUpRight size={14} className="case-feature-arrow" />
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {tab === "architecture" && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MONOLITH_EASE }}
            >
              <section className="case-section">
                <span className="case-label">04 / ARCHITECTURE</span>
                <h3>Under the hood.</h3>
                <p>{study.architecture}</p>
                <div className="tech-list case-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>
                      <Layers size={11} /> {tech}
                    </span>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {tab === "roadmap" && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MONOLITH_EASE }}
            >
              <section className="case-section case-roadmap">
                <span className="case-label">05 / NEXT ITERATION</span>
                <h3>Where it&apos;s going.</h3>
                {study.next.map((item, i) => (
                  <div className="case-roadmap-item" key={item}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                    <CheckCircle2 size={14} className="roadmap-icon" />
                  </div>
                ))}
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button type="button" className="project-modal-close" onClick={onClose}>
        <span>CLOSE CASE STUDY</span>
        <X size={15} />
      </button>
    </motion.div>
  );
}

export default function ProjectModal({
  selectedProject,
  onClose,
}: {
  selectedProject: string | null;
  onClose: () => void;
}) {
  const project = selectedProject
    ? projects.find((item) => item.name === selectedProject) ?? null
    : null;
  const study = project ? caseStudies[project.name] : null;

  return (
    <AnimatePresence>
      {project && study && (
        <motion.div
          className="overlay project-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <ProjectModalBody
            key={project.name}
            project={project}
            study={study}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
