/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00D4FF',
        secondary: '#0099CC',
        dark: '#0F172A',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-glow': 'pulseGlow 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 212, 255, 0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(0, 212, 255, 0)' },
        }
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        pharmalight: {
          "primary": "#00D4FF",
          "secondary": "#0099CC",
          "accent": "#00D4FF",
          "neutral": "#1e293b",
          "base-100": "#ffffff",
          "base-200": "#f0f9ff",
          "base-300": "#e0f2fe",
          "info": "#00D4FF",
          "success": "#22c55e",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
        pharmadark: {
          "primary": "#00D4FF",
          "secondary": "#0099CC",
          "accent": "#00D4FF",
          "neutral": "#e2e8f0",
          "base-100": "#0F172A",
          "base-200": "#1e293b",
          "base-300": "#334155",
          "info": "#00D4FF",
          "success": "#22c55e",
          "warning": "#f59e0b",
          "error": "#ef4444",
        },
      },
    ],
    darkTheme: "pharmadark",
  },
}
