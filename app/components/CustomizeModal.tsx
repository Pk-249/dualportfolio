"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Palette, RotateCcw, X } from "lucide-react";
import { accents, DEFAULT_ACCENT } from "../data/portfolio";
import { MONOLITH_EASE } from "./MotionPrimitives";

export default function CustomizeModal({
  open,
  accent,
  onSelectAccent,
  onClose,
}: {
  open: boolean;
  accent: string;
  onSelectAccent: (value: string) => void;
  onClose: () => void;
}) {
  const currentAccent =
    accents.find((item) => item.value === accent) ?? accents[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="custom-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="customize-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: MONOLITH_EASE }}
          >
            <div className="panel-header">
              <div>
                <span className="section-kicker">
                  <Palette size={12} /> PERSONALIZATION
                </span>
                <h2 id="customize-title">Customize accent.</h2>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={onClose}
                aria-label="Close customization panel"
              >
                <X size={17} />
              </button>
            </div>

            <div className="custom-section">
              <div className="custom-section-head">
                <h3>Interface signal colour</h3>
                <span className="custom-active-badge">
                  {currentAccent.name.toUpperCase()}
                </span>
              </div>
              <p>
                Updates highlights, glows, active borders, and GitHub heatmap
                intensity. Saved automatically.
              </p>

              <div className="accent-options">
                {accents.map((color) => {
                  const selected = accent === color.value;
                  return (
                    <button
                      type="button"
                      key={color.name}
                      className={`accent-option ${
                        selected ? "accent-selected" : ""
                      }`}
                      onClick={() => onSelectAccent(color.value)}
                      aria-label={`Select ${color.name} accent`}
                      title={`${color.name} (${color.role})`}
                    >
                      <span
                        className="accent-swatch"
                        style={{ backgroundColor: color.value }}
                      />
                      {selected && (
                        <b className="accent-check">
                          <Check size={12} strokeWidth={3} />
                        </b>
                      )}
                      <small>{color.role}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="custom-preview">
              <div className="custom-preview-top">
                <span>LIVE SIGNAL PREVIEW</span>
                <span>{currentAccent.value}</span>
              </div>
              <div className="preview-button">
                <span>MONOLITH INTERFACE ACCENT</span>
                <ArrowUpRight size={15} />
              </div>
            </div>

            <div className="custom-footer-actions">
              <button
                type="button"
                className="reset-custom"
                onClick={() => onSelectAccent(DEFAULT_ACCENT)}
              >
                <RotateCcw size={12} />
                <span>RESET DEFAULT (LIME)</span>
              </button>

              <button
                type="button"
                className="done-custom"
                onClick={onClose}
              >
                DONE
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
