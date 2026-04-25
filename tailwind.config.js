/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        terracotta: { DEFAULT: '#C4622D', light: '#D4784A', dark: '#A84E22' },
        espresso:   { DEFAULT: '#2C1810', light: '#3D2418' },
        cream:      { DEFAULT: '#FAF3E0', dark: '#F0E8CC' },
        gold:       { DEFAULT: '#D4A853', light: '#E0BC72' },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans:  ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
