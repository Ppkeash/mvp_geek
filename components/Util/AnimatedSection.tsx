import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../Util/gsapUtils";

/* ============================================================
   ANIMATED SECTION — ScrollTrigger Wrapper
   ──────────────────────────────────────────
   Wraps children in a scroll-triggered animation.
   CRITICAL: This component ONLY animates the opacity/transform
   of CHILD elements — never the container's layout properties.
   The wrapper has overflow:hidden to prevent layout breaks.
   ============================================================ */

type Props = {
  children: React.ReactNode;
  /** CSS selector for child elements to animate */
  childSelector?: string;
  /** Stagger delay between children */
  stagger?: number;
  /** Y offset for entrance */
  yOffset?: number;
  /** Animation duration */
  duration?: number;
  /** Extra className for the wrapper */
  className?: string;
  /** ScrollTrigger start position */
  triggerStart?: string;
};

const AnimatedSection: React.FC<Props> = ({
  children,
  childSelector = ":scope > *",
  stagger = 0.1,
  yOffset = 50,
  duration = 0.8,
  className = "",
  triggerStart = "top 85%",
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = sectionRef.current!.querySelectorAll(childSelector);

      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        {
          y: yOffset,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: duration,
          stagger: stagger,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: triggerStart,
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef); // Scope to this component

    return () => ctx.revert();
  }, [childSelector, stagger, yOffset, duration, triggerStart]);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};

export default AnimatedSection;
