/**
 * GSAP Animation Utilities for GEEK DROP
 * ──────────────────────────────────────────
 * Safe patterns for GSAP + Next.js + React 17:
 * - Uses gsap.context() for scoped cleanup
 * - Uses useRef + useEffect (no @gsap/react needed)
 * - Respects prefers-reduced-motion
 * - Never animates layout containers (only children)
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * Refresh ScrollTrigger instances after images load.
 * Call this in useEffect after major layout changes.
 */
export const refreshScrollTrigger = (): void => {
  if (typeof window === "undefined") return;
  // Wait for next frame + a bit for images
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
};

/**
 * Default GSAP configuration for Chainzoku animations
 */
export const gsapDefaults = {
  ease: "power4.out",
  duration: 0.8,
};

export { gsap, ScrollTrigger };
