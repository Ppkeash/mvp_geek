import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion } from "../Util/gsapUtils";
import styles from "./HeroCyberpunk.module.css";

/* ============================================================
   HERO CYBERPUNK — Chainzoku Design System
   Animated hero section using GSAP v3 with:
   • Character-split text reveal (clip-path mask + stagger)
   • Directional image wipe (clip-path sweep)
   • Glitch hover on CTA button
   • Decorative element fades
   • Respects prefers-reduced-motion
   ============================================================ */

const HeroCyberpunk: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const ctaGlitchRef = useRef<HTMLSpanElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageBorderRef = useRef<HTMLDivElement>(null);
  const decoGridRef = useRef<HTMLDivElement>(null);
  const decoCrossRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  // ── Split text into wrapped characters ──
  const splitTextToChars = (text: string, accentClass?: string) => {
    return text.split("").map((char, i) => (
      <span
        key={`${char}-${i}`}
        className={`${styles.headlineChar} ${accentClass || ""}`}
        aria-hidden="true"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  useEffect(() => {
    if (!heroRef.current) return;

    // ── Respect reduced motion ──
    if (prefersReducedMotion()) {
      // Show everything immediately without animation
      const els = [
        topBarRef.current,
        subtitleRef.current,
        ctaRef.current,
        bottomBarRef.current,
        scrollRef.current,
      ];
      els.forEach((el) => {
        if (el) el.style.opacity = "1";
      });
      if (imageWrapperRef.current) {
        imageWrapperRef.current.style.clipPath = "inset(0 0% 0 0)";
      }
      const chars = headlineRef.current?.querySelectorAll(
        `.${styles.headlineChar}`
      );
      if (chars) {
        chars.forEach((c: any) => {
          c.style.opacity = "1";
          c.style.transform = "none";
        });
      }
      return;
    }

    const ctx = gsap.context(() => {
      // Master timeline
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      // ── 1. Top bar slide in ──
      tl.fromTo(
        topBarRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 },
        0
      );

      // ── 2. Headline characters reveal (clip-path mask + stagger) ──
      const chars = headlineRef.current?.querySelectorAll(
        `.${styles.headlineChar}`
      );
      if (chars && chars.length > 0) {
        tl.fromTo(
          chars,
          {
            y: 120,
            opacity: 0,
            rotationX: -90,
          },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1.0,
            stagger: {
              each: 0.025,
              from: "start",
            },
            ease: "expo.out",
          },
          0.15
        );
      }

      // ── 3. Subtitle fade in with clip-path reveal ──
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30, clipPath: "inset(100% 0 0 0)" },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0 0 0)",
          duration: 0.8,
          ease: "power4.out",
        },
        0.7
      );

      // ── 4. CTA button slam ──
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, scale: 0.7, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          ease: "power4.out",
        },
        0.9
      );

      // ── 5. Image directional wipe (clip-path sweep left→right) ──
      tl.to(
        imageWrapperRef.current,
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "expo.out",
        },
        0.4
      );

      // ── 6. Image border accent ──
      tl.fromTo(
        imageBorderRef.current,
        { opacity: 0, x: 20, y: 20 },
        {
          opacity: 0.6,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "power4.out",
        },
        1.0
      );

      // ── 7. Decorative elements ──
      tl.fromTo(
        decoGridRef.current,
        { opacity: 0, scale: 0.5, rotation: -10 },
        { opacity: 1, scale: 1, rotation: 0, duration: 1.0, ease: "expo.out" },
        0.8
      );

      tl.fromTo(
        decoCrossRef.current,
        { opacity: 0, scale: 0.5, rotation: 45 },
        { opacity: 1, scale: 1, rotation: 0, duration: 1.0, ease: "expo.out" },
        1.0
      );

      // ── 8. Bottom bar ──
      tl.fromTo(
        bottomBarRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power4.out" },
        1.2
      );

      // ── 9. Scroll indicator ──
      tl.fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power4.out" },
        1.5
      );

      // ── CTA Button Hover — Glitch effect ──
      const ctaEl = ctaRef.current;
      const glitchEl = ctaGlitchRef.current;

      if (ctaEl && glitchEl) {
        const onEnter = () => {
          // Kill any existing tweens to prevent overlap
          gsap.killTweensOf([ctaEl, glitchEl]);

          // Brusque scale snap
          gsap.to(ctaEl, {
            scale: 1.05,
            duration: 0.08,
            ease: "power4.out",
            yoyo: true,
            repeat: 1,
          });

          // Glitch flash sequence
          const glitchTl = gsap.timeline();
          glitchTl
            .to(glitchEl, { opacity: 0.7, duration: 0.04 })
            .to(glitchEl, { opacity: 0, duration: 0.04 })
            .to(glitchEl, { opacity: 0.5, duration: 0.03 })
            .to(glitchEl, { opacity: 0, duration: 0.06 })
            .to(ctaEl, {
              x: -3,
              duration: 0.04,
              ease: "none",
            })
            .to(ctaEl, {
              x: 5,
              duration: 0.04,
              ease: "none",
            })
            .to(ctaEl, {
              x: -2,
              duration: 0.03,
              ease: "none",
            })
            .to(ctaEl, {
              x: 0,
              duration: 0.06,
              ease: "power4.out",
            });
        };

        const onLeave = () => {
          gsap.killTweensOf([ctaEl, glitchEl]);
          gsap.to(ctaEl, {
            scale: 1,
            x: 0,
            duration: 0.2,
            ease: "power4.out",
          });
          gsap.to(glitchEl, { opacity: 0, duration: 0.1 });
        };

        ctaEl.addEventListener("mouseenter", onEnter);
        ctaEl.addEventListener("mouseleave", onLeave);

        // Cleanup
        return () => {
          ctaEl.removeEventListener("mouseenter", onEnter);
          ctaEl.removeEventListener("mouseleave", onLeave);
        };
      }
    }, heroRef); // Scope all GSAP queries to heroRef

    return () => ctx.revert(); // Clean up all GSAP animations
  }, []);

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      id="hero-cyberpunk"
      aria-label="Hero Section — GEEK DROP"
    >
      {/* Noise texture */}
      <div className={styles.noiseOverlay} />

      {/* Decorative geometry */}
      <div ref={decoGridRef} className={styles.decoGrid} />
      <div ref={decoCrossRef} className={styles.decoCross} />

      {/* Main Grid */}
      <div className={styles.heroGrid}>
        {/* ── Top Bar ── */}
        <div ref={topBarRef} className={styles.topBar} style={{ opacity: 0 }}>
          <span className={styles.topLabel}>
            <span className={styles.topAccent}>●</span> Colección 2026
          </span>
          <span className={styles.topLabel}>
            Anime × Streetwear
          </span>
          <span className={styles.topLabel}>
            Drop <span className={styles.topAccent}>#001</span>
          </span>
        </div>

        {/* ── Content Column ── */}
        <div className={styles.contentCol}>
          {/* Headline — GEEK DROP */}
          <h1
            ref={headlineRef}
            className={styles.headline}
            aria-label="GEEK DROP"
          >
            <span className={styles.headlineLine}>
              {splitTextToChars("GEEK", styles.headlineAccent)}
            </span>
            <span className={styles.headlineLine}>
              {splitTextToChars("DROP")}
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className={styles.subtitle}
            style={{ opacity: 0 }}
          >
            Ropa urbana inspirada en tus mundos favoritos. Anime, manga y cultura
            geek fusionados en piezas únicas de edición limitada.
          </p>

          {/* CTA — Pill Accent Button */}
          <a
            ref={ctaRef}
            href="/product-category/new-arrivals"
            className={styles.ctaButton}
            id="cta-explorar-catalogo"
            style={{ opacity: 0 }}
          >
            <span ref={ctaGlitchRef} className={styles.ctaGlitch} />
            EXPLORAR CATÁLOGO
            <svg
              className={styles.ctaArrow}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M4 10H16M16 10L11 5M16 10L11 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        {/* ── Image Column ── */}
        <div className={styles.imageCol}>
          <div
            ref={imageWrapperRef}
            className={styles.imageWrapper}
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            <Image
              src="/bg-img/hero-anime-character.png"
              alt="Personaje anime con ropa streetwear cyberpunk — Colección GEEK DROP"
              width={520}
              height={780}
              layout="responsive"
              priority
            />
            <div ref={imageBorderRef} className={styles.imageBorder} />
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div ref={bottomBarRef} className={styles.bottomBar} style={{ opacity: 0 }}>
          <div className={styles.bottomStat}>
            <span className={styles.bottomStatValue}>200+</span>
            <span className={styles.bottomStatLabel}>Diseños Exclusivos</span>
          </div>
          <div className={styles.bottomStat}>
            <span className={styles.bottomStatValue}>LTD</span>
            <span className={styles.bottomStatLabel}>Edición Limitada</span>
          </div>
          <div className={styles.bottomStat}>
            <span className={styles.bottomStatValue}>24H</span>
            <span className={styles.bottomStatLabel}>Envío Express</span>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div ref={scrollRef} className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
};

export default HeroCyberpunk;
