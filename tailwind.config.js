/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: '#020617', // Deep Navy
            light: '#0b0f19',   // Navy Surface
            dark: '#000000',    // Pure Black
          },
          blue: {
            DEFAULT: '#2563eb', // Royal Blue
            glow: '#60a5fa',
            hover: '#1d4ed8',
          },
          amber: {
            DEFAULT: '#caa156', // Gold (mapped to amber to prevent breaking changes)
            glow: '#e5c158',
            hover: '#b48a30',
          },
          gold: {
            DEFAULT: '#caa156',
            glow: '#e5c158',
            hover: '#b48a30',
          },
          cyan: '#22d3ee',
          emerald: '#10b981',
          purple: '#8b5cf6',
          success: '#10b981',
          danger: '#ef4444',
          warning: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'noise-pattern': "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.025%22/%3E%3C/svg%3E')",
      },
      animation: {
        'pulse-slow': 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'aurora-shift': 'aurora 18s ease infinite alternate',
        'border-flow': 'borderFlow 4s ease infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        aurora: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 30px) scale(0.95)' },
          '100%': { transform: 'translate(10px, -20px) scale(1.05)' },
        },
        borderFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'amber': '0 0 30px rgba(245, 158, 11, 0.25)',
        'amber-lg': '0 0 60px rgba(245, 158, 11, 0.3)',
        'indigo': '0 0 30px rgba(99, 102, 241, 0.25)',
        'glow': '0 0 0 1px rgba(245,158,11,0.3), 0 0 20px rgba(245,158,11,0.15)',
      },
    },
  },
  plugins: [],
}
