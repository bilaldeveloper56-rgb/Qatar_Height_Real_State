/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: '#061713',
          900: '#0B251E',
          850: '#0F3228',
          800: '#133B31',
          700: '#1C4E42',
          600: '#276A5A',
          500: '#348B77',
          400: '#4EB39B',
          300: '#7CD2BF',
          100: '#D5F3EB',
          50: '#EFFBF7',
        },
        gold: {
          900: '#644A18',
          800: '#8C6925',
          700: '#AA8232',
          600: '#C9A86A',
          500: '#D4B77D',
          400: '#E5C992',
          300: '#F0DDB3',
          200: '#F7EBD1',
          100: '#FBF5E8',
          50: '#FDFBF5',
        },
        cream: {
          50: '#FFFFFF',
          100: '#FDFBF7',
          200: '#F6F4EE',
          300: '#ECE8DE',
          400: '#DED8CB',
          500: '#C5BEAF',
        },
        charcoal: {
          950: '#0C0E0E',
          900: '#121615',
          800: '#1B2220',
          700: '#2B3532',
          600: '#414D4A',
          500: '#60706B',
          400: '#8B9B96',
          300: '#B8C4C0',
          200: '#DDE3E1',
          100: '#F0F3F2',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 10px 30px -10px rgba(11, 37, 30, 0.08), 0 20px 25px -5px rgba(11, 37, 30, 0.04)',
        'luxury-hover': '0 20px 40px -15px rgba(11, 37, 30, 0.14), 0 0 1px 1px rgba(201, 168, 106, 0.25)',
        'gold-glow': '0 0 25px -5px rgba(201, 168, 106, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'subtle-pattern': 'radial-gradient(rgba(201, 168, 106, 0.08) 1px, transparent 1px)',
      }
    },
  },
  plugins: [],
}
