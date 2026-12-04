"use client";

import { MotionConfig } from "framer-motion";

/**
 * Global Framer Motion wrapper honoring user reduced-motion preferences.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
