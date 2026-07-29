import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'theme-gradient':
          'radial-gradient(circle at 50% 50%, rgb(var(--gray-10)) 20%, transparent 80%), conic-gradient(from 45deg at 50% 50%, rgb(var(--gray-0)) 0%, rgb(var(--gray-10)) 25%, rgb(var(--gray-0)) 50%, rgb(var(--gray-10)) 75%, rgb(var(--gray-0)) 100%)',
      },
      colors: {
        /* `white` uses an rgb-with-alpha-slot pattern so Tailwind's opacity
           modifiers (text-white/50, bg-white/8, border-white/25, etc.) work.
           Base value is unchanged from the previous #f8f8f8 primary. */
        white: 'rgb(248 248 248 / <alpha-value>)',
        'sidebar-gray': 'var(--secondary)',
        'channel-gray': 'var(--channel-gray)',
        'icon-gray': 'var(--icon-gray)',
        'hover-gray': '#f8f8f814',
        purple: '#4a154b',
      },
      fontFamily: {
        lato: ['var(--font-lato)', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
