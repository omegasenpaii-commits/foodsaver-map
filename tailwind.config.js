/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F8F9FA',
        surface: '#FFFFFF',
        primary: '#22C55E',
        'primary-dark': '#16A34A',
        'primary-light': '#DCFCE7',
        'text': '#1F2937',
        'text-muted': '#6B7280',
        'text-light': '#9CA3AF',
        border: '#E5E7EB',
        'gray-light': '#F3F4F6',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s ease-out infinite',
        'slide-up': 'slide-up 300ms ease-out',
        'fade-in': 'fade-in 200ms ease-out',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.4' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}