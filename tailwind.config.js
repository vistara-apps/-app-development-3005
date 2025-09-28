/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(210, 36%, 96%)',
        'accent': 'hsl(166, 81%, 45%)',
        'border': 'hsl(210, 36%, 87%)',
        'primary': 'hsl(222, 77%, 55%)',
        'surface': 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(214, 37%, 21%)',
        'text-secondary': 'hsl(214, 37%, 32%)',
        'dark': {
          'bg': 'hsl(222, 84%, 5%)',
          'surface': 'hsl(217, 33%, 17%)',
          'text-primary': 'hsl(210, 40%, 98%)',
          'text-secondary': 'hsl(215, 20%, 65%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '12px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '28px',
      },
      boxShadow: {
        'sm': '0 2px 4px hsla(0,0%,0%,0.05)',
        'md': '0 8px 24px hsla(0,0%,0%,0.12)',
        'lg': '0 16px 40px hsla(0,0%,0%,0.18)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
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
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}