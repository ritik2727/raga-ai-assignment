/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#0a0f1a',
          2: '#0e1525',
          3: '#141d32',
        },
        surface: {
          DEFAULT: '#1a243d',
          2: '#1f2d4a',
        },
        primary: {
          DEFAULT: '#4f8bff',
          glow: 'rgba(79,139,255,0.25)',
          dim: 'rgba(79,139,255,0.12)',
        },
        accent: {
          DEFAULT: '#00e5c0',
          2: '#ff6b6b',
          3: '#f5a623',
        },
        border: {
          DEFAULT: 'rgba(99,140,255,0.12)',
          2: 'rgba(99,140,255,0.22)',
        },
        text: {
          DEFAULT: '#e8edf8',
          2: '#8fa3c8',
          3: '#4d6080',
        },
        success: '#22d3a1',
        warning: '#f5a623',
        danger: '#ff5e5e',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.4)',
        lg: '0 8px 48px rgba(0,0,0,0.5)',
        primary: '0 4px 16px rgba(79,139,255,0.3)',
        'primary-lg': '0 8px 24px rgba(79,139,255,0.4)',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease both',
        'fade-in': 'fadeIn 0.3s ease both',
        'slide-in': 'slideIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both',
        'spin-slow': 'spin 0.8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(30px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
