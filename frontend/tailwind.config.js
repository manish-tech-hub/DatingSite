/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1800px',
    },
    extend: {
      backgroundImage: {
        'custom-gradient': 'linear-gradient(to_bottom, #76CABBB0 69%, #FF586200 100%)',
      },
    },
  },
  plugins: [],
};
export default config;