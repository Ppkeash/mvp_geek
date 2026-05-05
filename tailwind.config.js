module.exports = {
  purge: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1280px",
    },
    fontFamily: {
      sans: [
        "Inter",
        "ui-sans-serif",
        "system-ui",
        "-apple-system",
        "BlinkMacSystemFont",
        '"Segoe UI"',
        "Roboto",
        '"Helvetica Neue"',
        "Arial",
        "sans-serif",
      ],
      display: [
        '"Bebas Neue"',
        "ui-sans-serif",
        "system-ui",
        "sans-serif",
      ],
      body: [
        "Inter",
        "ui-sans-serif",
        "system-ui",
        "sans-serif",
      ],
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",

      /* ── Chainzoku Design System Colors ── */
      white: "#fffff7",        /* Ghost White */
      black: "#000000",        /* Midnight Ink */

      /* Core Dark Surfaces (NOT pure black — deep grays) */
      "deep-shadow": "#1c1616",
      "dark-surface": "#0d0b0b",
      "dark-elevated": "#161313",
      "dark-card": "#1e1a1a",
      "dark-border": "#2a2525",

      /* Legacy gray scale mapped to dark theme */
      gray100: "#1e1a1a",     /* Was light, now dark card */
      gray200: "#2a2525",     /* Was light border, now dark border */
      gray300: "#6b6363",     /* Muted text */
      gray400: "#9a9292",     /* Secondary text */
      gray500: "#fffff7",     /* Was dark text, now Ghost White (inverted) */

      /* Chainzoku Accent Colors */
      "electric-lime": "#cdfb52",
      "cyber-pink": "#f24ac7",
      "sky-blue": "#5c97ce",
      "faded-concrete": "#c4c1c6",
      "crimson-glare": "#ab0000",
      "lavender-ash": "#deafd2",
      "vibrant-magenta": "#f756a3",
      "olive-drab": "#485229",
      "forest-fern": "#8c9b57",

      /* Functional */
      red: "#F05454",
      yellow: "#F5B461",
      green: "#cdfb52",
      blue: "#5c97ce",
      lightgreen: "#0d0b0b",
    },
    extend: {
      backgroundImage: {
        "gradient-sky": "linear-gradient(rgb(162, 182, 207), rgb(196, 193, 198))",
        "dark-gradient": "linear-gradient(180deg, #0d0b0b 0%, #1c1616 100%)",
        "neon-glow": "radial-gradient(ellipse at 50% 0%, rgba(205,251,82,0.08) 0%, transparent 60%)",
      },
      boxShadow: {
        "neon-lime": "0 0 20px rgba(205, 251, 82, 0.15), 0 0 60px rgba(205, 251, 82, 0.05)",
        "neon-pink": "0 0 20px rgba(242, 74, 199, 0.15), 0 0 60px rgba(242, 74, 199, 0.05)",
        "card-dark": "0 4px 24px rgba(0, 0, 0, 0.4)",
      },
      borderColor: {
        DEFAULT: "#2a2525",
      },
      animation: {
        "pulse-neon": "pulseNeon 3s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out",
        "fade-in": "fadeIn 0.8s ease-out",
      },
      keyframes: {
        pulseNeon: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        slideUp: {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
    },
  },
  variants: {
    extend: {
      transform: ["group-hover"],
      scale: ["group-hover"],
      transitionDuration: ["group-hover"],
      letterSpacing: ["group-hover"],
      width: ["group-hover"],
      borderColor: ["group-hover"],
      backgroundColor: ["hover", "focus"],
      textColor: ["hover", "focus"],
      opacity: ["hover", "group-hover"],
    },
  },
  plugins: [],
};
