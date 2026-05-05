# 🎨 GEEK DROP — Changelog: Design System & GSAP Integration

## Executive Summary
Complete visual transformation of the Haru e-commerce template into a **"Streetwear / Anime Dark Theme"** storefront (GEEK DROP) powered by the Chainzoku design system and GSAP v3 animations.

---

## Phase 1: Visual Redesign (Dark Theme Foundation)

### Design Tokens Implemented

| Token | Value | Usage |
|-------|-------|-------|
| `--color-midnight-ink` | `#0e0e0e` | Pure black surfaces |
| `--color-deep-shadow` | `#1c1616` | Primary background |
| `--color-dark-surface` | `#1a1a1a` | Elevated cards/nav |
| `--color-dark-card` | `#2a2a2a` | Card backgrounds |
| `--color-dark-border` | `#333333` | Subtle borders |
| `--color-electric-lime` | `#CDFB52` | Primary accent (CTA, highlights) |
| `--color-cyber-pink` | `#FF2D6B` | Secondary accent |
| `--color-ghost-white` | `#F5F5F5` | Primary text |
| `--color-faded-concrete` | `#A0A0A0` | Secondary text |

### Files Modified

#### Configuration
- **`tailwind.config.js`** — Complete token overhaul: colors, fonts, shadows, animations, keyframes
- **`styles/globals.css`** — Dark theme defaults, neon scrollbar, section dividers, `prefers-reduced-motion` overrides
- **`styles/styles.css`** — Swiper nav/pagination themed with electric-lime accents
- **`pages/_document.tsx`** — Body element: `backgroundColor: #1c1616`, `overflowX: hidden`

#### Components
- **`Header/Header.tsx`** — Dark nav, sticky with backdrop-blur, GEEK DROP logo
- **`Header/Header.module.css`** — Electric-lime hover states
- **`Header/TopNav.tsx`** — Dark bar with lime accents
- **`Footer/Footer.tsx`** — GEEK DROP branding, newsletter section
- **`Footer/Footer.module.css`** — Lime headings, faded-concrete links
- **`Card/Card.module.css`** — Neon border hover glow, lime add-to-cart pill
- **`Card/Card.tsx`** — Faded-concrete price, lime mobile add-to-cart
- **`Buttons/Button.tsx`** — Ghost outline style (lime border/text → solid on hover)
- **`Buttons/LinkButton.tsx`** — Solid lime pill button with neon glow
- **`Input/Input.tsx`** — Dark card bg, lime border, ghost-white text
- **`OverlayContainer/OverlayContainer.module.css`** — Lime corner borders

#### Pages
- **`pages/index.tsx`** — All sections dark-themed
- **`pages/product-category/[category].tsx`** — Breadcrumb, sort dropdown themed
- **`pages/404.tsx`** — Dark background, lime home link

---

## Phase 2: GSAP Animation Integration

### Architecture

```
gsap.context() (React 17 compatible)
├── Scoped to useRef container
├── Automatic cleanup on unmount
└── No @gsap/react dependency needed
```

> [!IMPORTANT]
> **Golden Rule**: NEVER animate the container that defines Grid/Flex structure. Always animate CHILDREN inside overflow-hidden wrappers.

### Animation Inventory

| Component | Animation | Trigger | Duration |
|-----------|-----------|---------|----------|
| Hero Headline | Character split reveal (rotationX + stagger) | On mount | 1.0s |
| Hero Subtitle | Clip-path reveal (inset bottom→top) | On mount (0.7s delay) | 0.8s |
| Hero CTA | Scale slam + glitch hover | On mount (0.9s) + mouseenter | 0.5s |
| Hero Image | Directional wipe (clip-path sweep L→R) | On mount (0.4s delay) | 1.2s |
| Hero Decorations | Scale + rotation entrance | On mount (0.8s+) | 1.0s |
| Nav Items | Stagger from top (y:-15) | On mount | 0.5s |
| Category Banners | Scale + Y offset stagger | ScrollTrigger (80%) | 0.7s |
| Section Titles | yPercent reveal (overflow-hidden) | ScrollTrigger (85%) | 0.8s |
| Product Grid | Y offset stagger (0.08-0.12s) | ScrollTrigger (85%) | 0.8s |
| CTA Hover | Glitch sequence (x-jitter + opacity flash) | mouseenter | 0.25s |

### Utility Components Created

1. **`components/Util/gsapUtils.ts`**
   - GSAP + ScrollTrigger registration (SSR-safe)
   - `prefersReducedMotion()` helper
   - `refreshScrollTrigger()` for image load sync
   - Shared defaults

2. **`components/Util/AnimatedSection.tsx`**
   - Reusable ScrollTrigger wrapper
   - Configurable: `childSelector`, `stagger`, `yOffset`, `duration`, `triggerStart`
   - Safe pattern: only animates opacity/transform of children

3. **`components/Util/AnimatedTextReveal.tsx`**
   - Overflow-hidden wrapper with clip-path/yPercent reveal
   - Tag-agnostic (h2, h3, p, span, div)
   - Supports ScrollTrigger or immediate play
   - Configurable delay

### Accessibility

- ✅ `prefers-reduced-motion: reduce` — All animations disabled, elements shown immediately
- ✅ `aria-label` on hero section and CTA
- ✅ `aria-hidden="true"` on decorative character spans
- ✅ Skip-to-content link with electric-lime styling
- ✅ No autoplay video/audio

---

## Phase 3: QA Results

### Desktop (1920×1080)
- ✅ No horizontal overflow (body 1914px < viewport 1920px)
- ✅ Dark theme consistent across all sections
- ✅ Sticky header with backdrop-blur and neon shadow
- ✅ ScrollTrigger animations fire correctly
- ✅ No console errors

### Mobile (375×812)
- ✅ No horizontal overflow
- ✅ Responsive grid (2-column products)
- ✅ Hamburger menu visible
- ✅ Hero stacks vertically
- ✅ ADD TO CART text visible (electric-lime on dark)

### Known Limitations
- Product detail pages (`/products/[id]`) return 500 when no backend API is running (pre-existing, not caused by theme changes)
- Mock product prices show floating-point artifacts (e.g., `39.989999...`) — cosmetic, from fallback data

---

## File Inventory (All Changed Files)

```
tailwind.config.js              ← Token system
styles/globals.css               ← Dark theme base
styles/styles.css                ← Swiper overrides
pages/_document.tsx              ← Body dark bg
pages/index.tsx                  ← Home page + GSAP
pages/404.tsx                    ← Error page
pages/product-category/[category].tsx ← Category page
components/Header/Header.tsx     ← Nav + GSAP stagger
components/Header/Header.module.css
components/Header/TopNav.tsx
components/Footer/Footer.tsx
components/Footer/Footer.module.css
components/Card/Card.tsx
components/Card/Card.module.css
components/Buttons/Button.tsx
components/Buttons/LinkButton.tsx
components/Input/Input.tsx
components/OverlayContainer/OverlayContainer.module.css
components/HeroSection/HeroCyberpunk.tsx  ← Hero GSAP
components/Util/gsapUtils.ts     ← NEW: GSAP utilities
components/Util/AnimatedSection.tsx  ← NEW: ScrollTrigger wrapper
components/Util/AnimatedTextReveal.tsx  ← NEW: Text reveal
```

---

## Next Steps (Recommended)

1. **Product Detail Page** — Apply dark theme to `/products/[id]` page
2. **Shopping Cart / Checkout** — Theme `shopping-cart.tsx` and `checkout.tsx`
3. **Search Page** — Theme `search.tsx`
4. **Wishlist** — Theme `wishlist.tsx`
5. **Custom Product Images** — Replace mock product photos with anime/streetwear branded content
6. **Font Loading** — Add Druk Heavy webfont (currently using Bebas Neue as fallback)
