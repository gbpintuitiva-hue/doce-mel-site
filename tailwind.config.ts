import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gold': '#F6B800',
        'honey': '#FFC107',
        'white': '#FFFFFF',
        'black': '#111111',
        'beige': '#FFF7E8',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #F6B800 0%, #FFC107 100%)',
        'gradient-dark': 'linear-gradient(135deg, #111111 0%, #1f1f1f 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'gold': '0 8px 32px 0 rgba(246, 184, 0, 0.3)',
      },
      backdropBlur: {
        'glass': 'backdrop-blur(4px)',
      },
    },
  },
  plugins: [],
}

export default config
