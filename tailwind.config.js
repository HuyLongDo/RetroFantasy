/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        foreground: '#e5e5e5',
        card: '#12121a',
        'card-foreground': '#e5e5e5',
        primary: '#3b82f6',
        'primary-foreground': '#ffffff',
        secondary: '#1a1a2e',
        'secondary-foreground': '#e5e5e5',
        accent: '#8b5cf6',
        'accent-foreground': '#ffffff',
        muted: '#1f1f2e',
        'muted-foreground': '#a1a1aa',
        border: '#2a2a3e',
        input: '#1a1a2e',
        ring: '#3b82f6',
        neon: {
          blue: '#00d4ff',
          purple: '#8b5cf6',
          pink: '#ec4899',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 212, 255, 0.3)',
        'neon-purple': '0 0 20px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
