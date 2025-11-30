const path = require("path")

module.exports = {
  darkMode: "class",
  presets: [require("@medusajs/ui-preset")],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        width: "width margin",
        height: "height",
        bg: "background-color",
        display: "display opacity",
        visibility: "visibility",
        padding: "padding-top padding-right padding-bottom padding-left",
      },
      colors: {
        // Premium Vape Shop Theme Colors
        primary: {
          DEFAULT: "#D4AF37", // Gold - for key accents, headings, borders, icons
          50: "#FDF6E3",
          100: "#F9E79F",
          200: "#F4D03F",
          300: "#F1C40F",
          400: "#D4AF37",
          500: "#B7950B",
          600: "#9A7D0A",
          700: "#7D6608",
          800: "#5D4E06",
          900: "#3E3504",
        },
        secondary: {
          DEFAULT: "#A0AEC0", // Cool gray - for secondary UI, card backgrounds, muted text
          50: "#F7FAFC",
          100: "#EDF2F7",
          200: "#E2E8F0",
          300: "#CBD5E0",
          400: "#A0AEC0",
          500: "#718096",
          600: "#4A5568",
          700: "#2D3748",
          800: "#1A202C",
          900: "#171923",
        },
        accent: {
          DEFAULT: "#FF6B6B", // Vibrant coral - for buttons, links, hover effects
          50: "#FFF5F5",
          100: "#FED7D7",
          200: "#FEB2B2",
          300: "#FC8181",
          400: "#FF6B6B",
          500: "#E53E3E",
          600: "#C53030",
          700: "#9B2C2C",
          800: "#742A2A",
          900: "#4A1818",
        },
        background: {
          DEFAULT: "#1C1C1C", // Dark charcoal - main background
          light: "#2A2A2A",
          card: "#262626",
        },
        text: {
          DEFAULT: "#FFFFFF", // Primary text on dark backgrounds
          muted: "#A0AEC0",
          gold: "#D4AF37",
        },
        // Keep existing grey scale for compatibility
        grey: {
          0: "#FFFFFF",
          5: "#F9FAFB",
          10: "#F3F4F6",
          20: "#E5E7EB",
          30: "#D1D5DB",
          40: "#9CA3AF",
          50: "#6B7280",
          60: "#4B5563",
          70: "#374151",
          80: "#1F2937",
          90: "#111827",
        },
      },
      borderRadius: {
        none: "0px",
        soft: "2px",
        base: "4px",
        rounded: "8px",
        large: "16px",
        circle: "9999px",
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xsmall": "320px",
        xsmall: "512px",
        small: "1024px",
        medium: "1280px",
        large: "1440px",
        xlarge: "1680px",
        "2xlarge": "1920px",
      },
      fontSize: {
        "3xl": "2rem",
      },
      fontFamily: {
        // Premium Vape Shop Typography
        headline: [
          "Orbitron", // Futuristic techno vibe for headings
          "Audiowide",
          "Anton",
          "Montserrat Alternates",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "Poppins", // Geometric, clean, fits futuristic luxury
          "Inter",
          "Roboto",
          "Open Sans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        // Keep default sans for compatibility
        sans: [
          "Poppins",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Ubuntu",
          "sans-serif",
        ],
      },
      keyframes: {
        ring: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-in-right": {
          "0%": {
            opacity: "0",
            transform: "translateX(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-in-top": {
          "0%": {
            opacity: "0",
            transform: "translateY(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-out-top": {
          "0%": {
            height: "100%",
          },
          "99%": {
            height: "0",
          },
          "100%": {
            visibility: "hidden",
          },
        },
        "accordion-slide-up": {
          "0%": {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
          "100%": {
            height: "0",
            opacity: "0",
          },
        },
        "accordion-slide-down": {
          "0%": {
            "min-height": "0",
            "max-height": "0",
            opacity: "0",
          },
          "100%": {
            "min-height": "var(--radix-accordion-content-height)",
            "max-height": "none",
            opacity: "1",
          },
        },
        enter: {
          "0%": { transform: "scale(0.9)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        leave: {
          "0%": { transform: "scale(1)", opacity: 1 },
          "100%": { transform: "scale(0.9)", opacity: 0 },
        },
        "slide-in": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
        "glow-gold": {
          "0%, 100%": { 
            boxShadow: "0 0 5px #D4AF37, 0 0 10px #D4AF37, 0 0 15px #D4AF37" 
          },
          "50%": { 
            boxShadow: "0 0 10px #D4AF37, 0 0 20px #D4AF37, 0 0 30px #D4AF37" 
          },
        },
        "glow-coral": {
          "0%, 100%": { 
            boxShadow: "0 0 5px #FF6B6B, 0 0 10px #FF6B6B, 0 0 15px #FF6B6B" 
          },
          "50%": { 
            boxShadow: "0 0 10px #FF6B6B, 0 0 20px #FF6B6B, 0 0 30px #FF6B6B" 
          },
        },
        "scale-hover": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.05)" },
        },
        "glassmorphism-reveal": {
          "0%": { 
            opacity: "1",
            backdropFilter: "blur(20px)",
            transform: "scale(1.02)"
          },
          "70%": {
            opacity: "0.3",
            backdropFilter: "blur(8px)",
            transform: "scale(1.01)"
          },
          "100%": { 
            opacity: "0",
            backdropFilter: "blur(0px)",
            transform: "scale(1)",
            visibility: "hidden"
          },
        },
        "shimmer-reveal": {
          "0%": { 
            transform: "translateX(-100%) rotate(45deg)",
            opacity: "0"
          },
          "30%": {
            opacity: "1"
          },
          "70%": {
            opacity: "1"
          },
          "100%": { 
            transform: "translateX(100%) rotate(45deg)",
            opacity: "0"
          },
        },
        "gold-glow-pulse": {
          "0%, 100%": { 
            boxShadow: "0 0 20px #D4AF37, inset 0 0 20px rgba(212, 175, 55, 0.1)" 
          },
          "50%": { 
            boxShadow: "0 0 40px #D4AF37, inset 0 0 40px rgba(212, 175, 55, 0.2)" 
          },
        },
        "smoke-rise": {
          "0%": { 
            opacity: "0",
            transform: "translateY(20px) scale(0.8) rotate(0deg)",
            filter: "blur(2px)"
          },
          "20%": {
            opacity: "0.6",
            transform: "translateY(10px) scale(0.9) rotate(5deg)",
            filter: "blur(1px)"
          },
          "60%": {
            opacity: "0.8",
            transform: "translateY(-10px) scale(1.1) rotate(-3deg)",
            filter: "blur(0.5px)"
          },
          "100%": { 
            opacity: "0",
            transform: "translateY(-40px) scale(1.3) rotate(8deg)",
            filter: "blur(4px)"
          },
        },
        "smoke-swirl": {
          "0%": { 
            opacity: "0",
            transform: "translateY(0px) translateX(0px) scale(0.5) rotate(0deg)",
            filter: "blur(1px)"
          },
          "30%": {
            opacity: "0.7",
            transform: "translateY(-8px) translateX(5px) scale(0.8) rotate(15deg)",
            filter: "blur(0.5px)"
          },
          "70%": {
            opacity: "0.5",
            transform: "translateY(-20px) translateX(-10px) scale(1.2) rotate(-10deg)",
            filter: "blur(1px)"
          },
          "100%": { 
            opacity: "0",
            transform: "translateY(-35px) translateX(15px) scale(1.5) rotate(25deg)",
            filter: "blur(3px)"
          },
        },
        "smoke-wisp-1": {
          "0%": { 
            opacity: "0",
            transform: "translateY(10px) translateX(-5px) scale(0.6) rotate(-10deg)"
          },
          "25%": {
            opacity: "0.4",
            transform: "translateY(-5px) translateX(2px) scale(0.8) rotate(5deg)"
          },
          "75%": {
            opacity: "0.6",
            transform: "translateY(-25px) translateX(8px) scale(1.1) rotate(-15deg)"
          },
          "100%": { 
            opacity: "0",
            transform: "translateY(-45px) translateX(-12px) scale(1.4) rotate(20deg)"
          },
        },
        "smoke-wisp-2": {
          "0%": { 
            opacity: "0",
            transform: "translateY(15px) translateX(8px) scale(0.5) rotate(15deg)"
          },
          "30%": {
            opacity: "0.5",
            transform: "translateY(0px) translateX(-3px) scale(0.7) rotate(-8deg)"
          },
          "80%": {
            opacity: "0.3",
            transform: "translateY(-30px) translateX(12px) scale(1.2) rotate(30deg)"
          },
          "100%": { 
            opacity: "0",
            transform: "translateY(-50px) translateX(-8px) scale(1.6) rotate(-25deg)"
          },
        },
        scroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(calc(-50% - 1rem))" },
        },
      },
      animation: {
        ring: "ring 2.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
        "fade-in-right":
          "fade-in-right 0.3s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-in-top": "fade-in-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-out-top":
          "fade-out-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "accordion-open":
          "accordion-slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        "accordion-close":
          "accordion-slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        enter: "enter 200ms ease-out",
        "slide-in": "slide-in 1.2s cubic-bezier(.41,.73,.51,1.02)",
        leave: "leave 150ms ease-in forwards",
        "glow-gold": "glow-gold 2s ease-in-out infinite",
        "glow-coral": "glow-coral 2s ease-in-out infinite",
        "scale-hover": "scale-hover 0.2s ease-out forwards",
        "glassmorphism-reveal": "glassmorphism-reveal 2s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "shimmer-reveal": "shimmer-reveal 2.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards",
        "gold-glow-pulse": "gold-glow-pulse 2s ease-in-out infinite",
        "smoke-rise": "smoke-rise 3s ease-out forwards",
        "smoke-swirl": "smoke-swirl 2s ease-out forwards",
        "smoke-wisp-1": "smoke-wisp-1 3.5s ease-out forwards",
        "smoke-wisp-2": "smoke-wisp-2 4s ease-out 0.3s forwards",
        scroll: "scroll 30s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-radix")()],
}
