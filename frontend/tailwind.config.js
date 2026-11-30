/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium B2B Landing Page Design System - Pure Dark Aesthetic
        'landing': {
          'bg': '#0D0F12',            // Near Black - Primary sections
          'bg-alt': '#121418',        // Charcoal - Alternate sections
          'surface': '#161A1F',       // Subtle lift - Cards
          'card': '#1A1E24',          // Card backgrounds on alt sections
          'accent': '#0099FF',        // Vibrant Blue - CTAs and highlights
          'text': '#F0F4F8',          // Off-White - Body text
          'heading': '#FFFFFF',       // Pure White - Main headings
          'border': '#252A31',        // Subtle border color (neutral gray)
          'muted': '#6B7280',         // Muted text for secondary content
        },
        // ------------------------------------------------------------------
        // THEME-AWARE FILLS
        // Surface/bg/text/border read from CSS variables (see globals.css),
        // so a single `.dark` class on <html> swaps every fill at once.
        // Accent (#0099FF) and status colors are LITERAL on purpose: they must
        // stay identical in both light and dark mode.
        // ------------------------------------------------------------------
        // Unified Glass Design System (formerly Apple-inspired)
        'apple': {
          'bg': 'rgb(var(--ds-bg) / <alpha-value>)',
          'surface': 'rgb(var(--ds-surface) / <alpha-value>)',
          'surface-hover': 'rgb(var(--ds-surface-alt) / <alpha-value>)',
          'border': 'rgb(var(--ds-border) / <alpha-value>)',
          'accent': '#0099FF',        // Vibrant Blue - Primary actions (fixed)
          'text': 'rgb(var(--ds-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--ds-text-muted) / <alpha-value>)',
          'success': '#22c55e',       // Standard Green - Success states (fixed)
          'warning': '#FF9500',       // Orange for warnings (fixed)
          'error': '#FF3B30',         // System Red for errors (fixed)
        },
        // Dashboard theme - theme-aware fills, fixed accent
        'dashboard-dark': 'rgb(var(--ds-bg) / <alpha-value>)',
        'dashboard': {
          'bg': 'rgb(var(--ds-bg) / <alpha-value>)',
          'surface': 'rgb(var(--ds-surface) / <alpha-value>)',
          'surface-alt': 'rgb(var(--ds-surface-alt) / <alpha-value>)',
          'card': 'rgb(var(--ds-card) / <alpha-value>)',
          'border': 'rgb(var(--ds-border) / <alpha-value>)',
          'border-light': 'rgb(var(--ds-border-light) / <alpha-value>)',
          'accent': '#0099FF',        // Vibrant Blue (fixed)
          'text': 'rgb(var(--ds-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--ds-text-muted) / <alpha-value>)',
        },
        // Legacy Dashbrd support (mapped to theme-aware fills)
        'dashbrd': {
          'bg': 'rgb(var(--ds-bg) / <alpha-value>)',
          'card': 'rgb(var(--ds-surface) / <alpha-value>)',
          'card-hover': 'rgb(var(--ds-surface-alt) / <alpha-value>)',
          'border': 'rgb(var(--ds-border) / <alpha-value>)',
          'border-light': 'rgb(var(--ds-border-light) / <alpha-value>)',
          'accent': '#0099FF',
          'accent-glow': 'rgba(0, 153, 255, 0.2)',
          'text': 'rgb(var(--ds-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--ds-text-muted) / <alpha-value>)',
          'text-subtle': 'rgb(var(--ds-text-muted) / <alpha-value>)',
          'success': '#34C759',
          'warning': '#FF9500',
          'error': '#FF3B30',
        },
        // OmniVerifier Design System (legacy - theme-aware fills)
        'omni-black': 'rgb(var(--ds-bg) / <alpha-value>)',
        'omni-dark': 'rgb(var(--ds-surface) / <alpha-value>)',
        'omni-cyan': '#0099FF',
        'omni-white': 'rgb(var(--ds-text) / <alpha-value>)',
        'omni-gray': 'rgb(var(--ds-text-muted) / <alpha-value>)',
        'omni-light-gray': 'rgb(var(--ds-text-muted) / <alpha-value>)',
        'omni-border': 'rgb(var(--ds-border) / <alpha-value>)',
        // Legacy support
        border: 'rgb(var(--ds-border) / <alpha-value>)',
        background: 'rgb(var(--ds-bg) / <alpha-value>)',
        foreground: 'rgb(var(--ds-text) / <alpha-value>)',
        primary: {
          DEFAULT: '#0099FF',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: 'rgb(var(--ds-surface) / <alpha-value>)',
          foreground: 'rgb(var(--ds-text) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'rgb(var(--ds-text-muted) / <alpha-value>)',
          foreground: 'rgb(var(--ds-text-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: '#0099FF',
          foreground: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'sans-serif'],
      },
      spacing: {
        'xs': '4px',
        's': '8px',
        'm': '12px',
        'l': '16px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '60px',
        '5xl': '100px',
        '15': '60px',
      },
    },
  },
  plugins: [],
}


