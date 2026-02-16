/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "hsl(217 91% 60%)",
        secondary: "hsl(217 91% 60%)",
        background: "hsl(210 40% 98%)",
        foreground: "hsl(214 32% 17%)",
        midnight: "#2E5C8A",
        porcelain: "#F0F7FF",
        royal: {
          600: "#2563EB",
          900: "#1E3A8A",
        }
      },
      backgroundImage: {
        'gradient-royal': "linear-gradient(135deg, #1E40AF 0%, #2563EB 50%, #3B82F6 100%)",
        'gradient-soft': "linear-gradient(135deg, #F0F7FF 0%, #FFFFFF 50%, #E8F4FD 100%)",
      }
    },
  },
  plugins: [],
}