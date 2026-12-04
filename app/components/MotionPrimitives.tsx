"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";

export const MONOLITH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MonolithMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay, ease: MONOLITH_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function ViewportReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: MONOLITH_EASE }}
    >
      {children}
    </motion.div>
  );
}
