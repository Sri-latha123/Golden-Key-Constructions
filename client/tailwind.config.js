/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#D97706',       // Golden key accent
          goldLight: '#FBBF24',
          solar: '#EAB308',      // Solar energetic yellow
          navy: '#0F172A',       // Deep corporate navy
          navyLight: '#1E293B',
          civil: '#2563EB',      // Infrastructure blue
          emerald: '#10B981'     // Eco energy green
        }
      }
    },
  },
  plugins: [],
}
