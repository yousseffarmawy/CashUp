/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          neon: '#10b981',
        }
      },
      boxShadow: {
        'neon-glow': '0 0 40px rgba(16, 185, 129, 0.8)',
        'neon-glow-lg': '0 0 60px rgba(16, 185, 129, 0.6)',
        'neon-glow-sm': '0 0 20px rgba(16, 185, 129, 0.5)',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(16, 185, 129, 0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(16, 185, 129, 0.8)' },
        },
        'shine-sweep': {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'blur-rotation': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'shine-sweep': 'shine-sweep 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'blur-rotation': 'blur-rotation 8s linear infinite',
      },
      backdropBlur: {
        'xl': '40px',
      },
    },
  },
  plugins: [],
}
