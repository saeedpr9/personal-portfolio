"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Razor-thin scroll progress line pinned to the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[3px] origin-right"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #ff2e54 0%, #ffd60a 50%, #d4ff00 100%)",
        boxShadow: "0 0 12px rgba(212, 255, 0, 0.65)",
      }}
    />
  );
}
