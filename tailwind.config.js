/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Renamed/mapped to premium Royal Ultraviolet & Lavender
        gold: {
          50: '#F9F5FF',   // Softest Lavender Ice
          100: '#F3E8FF',  // Soft Lilac Tint
          200: '#E9D5FF',  // Lavender Mist
          300: '#D8B4FE',  // Light Ultraviolet
          400: '#C084FC',  // Bright Amethyst
          500: '#8B5CF6',  // Master Premium Royal Ultraviolet
          600: '#7C3AED',  // Royal Indigo-Violet
          700: '#6D28D9',  // Deep Velvet Purple
          800: '#5B21B6',  // Midnight Purple
          900: '#4C1D95',  // Dark Orchid
          950: '#2E1065',  // Imperial Obsidian
        },
        // Renamed/mapped to Ice Alabaster & Platinum Silver
        champagne: {
          50: '#F8FAFC',   // Crisp Alabaster White
          100: '#F1F5F9',  // Ice Platinum
          150: '#E2E8F0',  // Platinum Silver
          200: '#E2E8F0',  // Brushed Metal
          300: '#CBD5E1',  // Silver Grey
          400: '#94A3B8',  // Steel
          500: '#64748B',  // Slate
        },
        dark: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#94A3B8',
          400: '#64748B',
          500: '#0B0F19',  // Elite Charcoal Obsidian
          600: '#080C14',  // Midnight Velvet
          700: '#05070B',  // Deep Obsidian Void
          850: '#030406',
          900: '#010203',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Cinzel"', 'Playfair Display', 'serif'],
      },
      animation: {
        'scan-slow': 'scan 3s linear infinite',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        scan: {
          '0%, 100%': { transform: 'translateY(0%)', opacity: '0.4' },
          '50%': { transform: 'translateY(100%)', opacity: '1' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      },
      boxShadow: {
        'gold-sm': '0 1px 3px 0 rgba(139, 92, 246, 0.1), 0 1px 2px -1px rgba(139, 92, 246, 0.1)',
        'gold-md': '0 4px 6px -1px rgba(139, 92, 246, 0.15), 0 2px 4px -2px rgba(139, 92, 246, 0.1)',
        'gold-lg': '0 10px 15px -3px rgba(139, 92, 246, 0.2), 0 4px 6px -4px rgba(139, 92, 246, 0.15)',
        'gold-glow': '0 0 15px rgba(139, 92, 246, 0.35)',
        'gold-glow-large': '0 0 30px rgba(139, 92, 246, 0.5)',
      }
    },
  },
  plugins: [],
}
