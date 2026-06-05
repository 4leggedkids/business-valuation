/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
    './app/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: '#fcd842',
        secondary: '#000000',
        coral: '#e66e51',
        'brand-gray': '#e5e4e3',
        teal: '#2b9d83',
        orange: '#ff9e30',
      },
      fontFamily: {
        heading: ['var(--font-poppins)', 'sans-serif'],
        body: ['var(--font-poppins)', 'sans-serif'],
        accent: ['Feeling Passionate', 'cursive'],
      },
    },
  },
  plugins: [],
}

export default config
