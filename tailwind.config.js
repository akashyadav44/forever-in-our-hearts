export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#050505",
        coal: "#0d0c0a",
        ember: "#16130d",
        gold: { DEFAULT: "#d4af37", soft: "#e8cf7a", deep: "#8a6d1b" },
        bone: "#efe6d2",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        body: ["Mulish", "sans-serif"],
        deva: ['"Tiro Devanagari Hindi"', "serif"],
      },
    },
  },
  plugins: [],
};
