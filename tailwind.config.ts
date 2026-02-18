import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          indigo: "#3A2A80",
          "indigo-light": "#5040A0",
          "indigo-dark": "#2A1E60",
          green: "#7CC623",
          "green-light": "#96D63D",
          "green-dark": "#5EA010",
          yellow: "#FFD700",
          sky: "#E0F7FA",
          "sky-dark": "#B2EBF2",
        },
      },
      fontFamily: {
        nunito: ["Nunito", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        "indigo-soft": "0 20px 60px -10px rgba(58, 42, 128, 0.15)",
        "green-soft": "0 20px 60px -10px rgba(124, 198, 35, 0.2)",
        "card": "0 8px 40px -8px rgba(58, 42, 128, 0.12)",
        "card-hover": "0 20px 60px -8px rgba(58, 42, 128, 0.2)",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #E0F7FA 0%, #ffffff 60%)",
        "brand-gradient": "linear-gradient(135deg, #3A2A80 0%, #5040A0 100%)",
        "green-gradient": "linear-gradient(135deg, #7CC623 0%, #96D63D 100%)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "bounce-soft": "bounce-soft 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        "bounce-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
