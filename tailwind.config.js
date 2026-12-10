/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      colors: {
        sidebar: "#201F24",
        page: "#F8F4F0",
        card: "#FFFFFF",
        ink: "#201F24",
        line: "#E5E0DB",
        muted: "#696868",

        primary: {
          DEFAULT: "#277C78",
          hover: "#1F6360",
        },

        income: "#277C78",
        danger: "#C94736",
      },
    },
  },
  plugins: [],
};
