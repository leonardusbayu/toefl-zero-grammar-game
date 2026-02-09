/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1E3A8A", // Deep blue
          foreground: "#FFFFFF",
        },
        success: {
          DEFAULT: "#10B981", // Bright green
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#F59E0B", // Warm orange
          foreground: "#FFFFFF",
        },
        neutral: {
          DEFAULT: "#6B7280", // Soft gray
          foreground: "#FFFFFF",
        },
      },
    },
  },
  plugins: [],
};
