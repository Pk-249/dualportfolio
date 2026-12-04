"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Palette, Search } from "lucide-react";
import {
  accents,
  projects,
  sections,
  type SectionId,
} from "../data/portfolio";
import { MONOLITH_EASE } from "./MotionPrimitives";
import { SectionIcon } from "./NavigationChrome";

type CommandAction = {
  id: string;
  group: "NAVIGATION" | "CASE STUDIES" | "INTERFACE";
  label: string;
  meta: string;
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onSelectProject,
  onOpenCustomize,
  onSelectAccent,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
  onSelectProject: (name: string) => void;
  onOpenCustomize: () => void;
  onSelectAccent: (value: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [cursor, setCursor] = useState(0);

  const handleClose = useCallback(() => {
    setSearch("");
    setCursor(0);
    onClose();
  }, [onClose]);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = sections.map((section) => ({
      id: `nav-${section.id}`,
      group: "NAVIGATION",
      label: section.label,
      meta: `${section.code} · ${section.tagline}`,
      run: () => {
        onNavigate(section.id);
        handleClose();
      },
    }));

    const projectActions: CommandAction[] = projects.map((project) => ({
      id: `proj-${project.name}`,
      group: "CASE STUDIES",
      label: project.name,
      meta: `${project.category} · ${project.type}`,
      run: () => {
        onNavigate("development");
        onSelectProject(project.name);
        handleClose();
      },
    }));

    const interfaceActions: CommandAction[] = [
      {
        id: "ui-customize",
        group: "INTERFACE",
        label: "Customize interface accent",
        meta: "Open accent colour switcher",
        run: () => {
          handleClose();
          onOpenCustomize();
        },
      },
      ...accents.slice(0, 3).map((item) => ({
        id: `accent-${item.name}`,
        group: "INTERFACE" as const,
        label: `Switch accent: ${item.name}`,
        meta: item.value,
        run: () => {
          onSelectAccent(item.value);
          handleClose();
        },
      })),
    ];

    return [...navActions, ...projectActions, ...interfaceActions];
  }, [handleClose, onNavigate, onOpenCustomize, onSelectAccent, onSelectProject]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, search]);

  const safeCursor = filtered.length > 0 ? Math.min(cursor, filtered.length - 1) : 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[safeCursor]?.run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay command-overlay"
          onClick={handleClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="command-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: MONOLITH_EASE }}
          >
            <div className="command-search">
              <Search size={16} className="command-search-icon" />
              <input
                autoFocus
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Jump to section, project, or theme..."
                aria-label="Search commands"
              />
              <button type="button" onClick={handleClose}>
                ESC
              </button>
            </div>

            <div className="command-results">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const isFocused = idx === safeCursor;
                  const sectionId = item.id.startsWith("nav-")
                    ? (item.id.replace("nav-", "") as SectionId)
                    : null;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`command-row ${
                        isFocused ? "command-row-focused" : ""
                      }`}
                      onMouseEnter={() => setCursor(idx)}
                      onClick={item.run}
                    >
                      <span className="command-row-icon">
                        {sectionId ? (
                          <SectionIcon id={sectionId} size={15} />
                        ) : item.group === "CASE STUDIES" ? (
                          <FolderGit2 size={15} />
                        ) : (
                          <Palette size={15} />
                        )}
                      </span>
                      <span className="command-row-main">
                        <strong>{item.label}</strong>
                        <small>{item.meta}</small>
                      </span>
                      <span className="command-row-group">{item.group}</span>
                      <ArrowUpRight size={14} className="command-arrow" />
                    </button>
                  );
                })
              ) : (
                <div className="command-empty">
                  No matching destinations or commands.
                </div>
              )}
            </div>

            <div className="command-footer">
              <span>↑↓ NAVIGATE · ↵ SELECT</span>
              <span>MONOLITH COMMAND</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
