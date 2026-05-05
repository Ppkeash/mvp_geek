import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsapUtils";

/* ============================================================
   ANIMATED TEXT REVEAL
   ──────────────────────────────────────────
   Wraps text in an overflow-hidden container and reveals
   it from below using clip-path / yPercent.
   SAFE: Only animates child span, never the wrapper.
   ============================================================ */

type Props = {
  children: React.ReactNode;
  /** Tag to render */
  as?: "h2" | "h3" | "h4" | "p" | "span" | "div";
  /** Extra className */
  className?: string;
  /** Use ScrollTrigger (true) or play immediately (false) */
  scrollTriggered?: boolean;
  /** Delay before animation starts */
  delay?: number;
};

const AnimatedTextReveal: React.FC<Props> = ({
  children,
  as: Tag = "div",
  className = "",
  scrollTriggered = true,
  delay = 0,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapperRef.current || prefersReducedMotion()) return;

    const inner = wrapperRef.current.querySelector(".atr-inner");
    if (!inner) return;

    const ctx = gsap.context(() => {
      const config: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        delay: delay,
        ease: "power4.out",
      };

      if (scrollTriggered) {
        config.scrollTrigger = {
          trigger: wrapperRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        };
      }

      gsap.fromTo(
        inner,
        { yPercent: 100, opacity: 0 },
        config
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [scrollTriggered, delay]);

  return (
    <div ref={wrapperRef} style={{ overflow: "hidden" }}>
      <Tag className={`atr-inner ${className}`}>
        {children}
      </Tag>
    </div>
  );
};

export default AnimatedTextReveal;
