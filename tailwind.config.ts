import type { Config } from "tailwindcss"
import animate from "tailwindcss-animate"

/**
 * SISTEMA DE DISEÑO — Centro Comercial Elite
 * Tokens en un solo lugar: colores, tipografía, radios, sombras y anchos.
 * Los componentes (.btn, .input, .card, .t-*) viven en app/globals.css y usan estos tokens.
 *
 * Nota: "primary" es el ROJO de marca y "secondary" el AZUL de marca
 * (así estaba la paleta efectiva del sitio; no se cambió ningún color).
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca",
          300: "#fca5a5",
          400: "#f87171",
          500: "#c8181c", // rojo de marca
          600: "#b91c1c",
          700: "#991b1b",
          800: "#7f1d1d",
          900: "#450a0a",
        },
        secondary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#002d5a", // azul de marca
          600: "#1e40af",
          700: "#1d4ed8",
          800: "#1e3a8a",
          900: "#1e293b",
        },
        success: { 50: "#f0fdf4", 500: "#22c55e", 600: "#16a34a" },
        warning: { 50: "#fffbeb", 500: "#f59e0b", 600: "#d97706" },
        error: { 50: "#fef2f2", 500: "#ef4444", 600: "#dc2626" },
        "accent-yellow": "#fbbf24",
        "accent-purple": "#a855f7",
        "accent-green": "#10b981",
        neutral: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#e5e5e5",
          300: "#d4d4d4",
          400: "#a3a3a3",
          500: "#737373",
          600: "#525252",
          700: "#404040",
          800: "#262626",
          900: "#171717",
        },
        info: "#3b82f6",
        // Tokens heredados de shadcn (carousel y similares)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      // Radios: controles 8px, tarjetas 12px, contenedores grandes 16px. Los píldora solo para insignias.
      borderRadius: {
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
      // Sombras sobrias, sin brillo
      boxShadow: {
        soft: "0 1px 2px rgba(23,23,23,0.06), 0 1px 3px rgba(23,23,23,0.04)",
        medium: "0 4px 12px -2px rgba(23,23,23,0.10), 0 2px 4px rgba(23,23,23,0.04)",
        strong: "0 16px 32px -12px rgba(23,23,23,0.22), 0 4px 8px rgba(23,23,23,0.05)",
      },
      maxWidth: {
        contenido: "72rem", // ancho máximo de contenido
        lectura: "42rem", // ancho máximo de texto corrido
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
    },
  },
  plugins: [animate],
}

export default config
