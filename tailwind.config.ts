import type { Config } from "tailwindcss";

// Warna & font situs diatur di sini. Ganti "accent" untuk mengubah warna merah.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#eef1ff",
        ink: "#1c1d2b",
        muted: "#62667d",
        accent: "#f2103f",
        line: "#dde2f5",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
