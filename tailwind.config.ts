import type { Config } from "tailwindcss";

// Tailwind CSS 4 默认使用 CSS-first 配置，这里保留该文件，
// 用于 IDE 提示以及兼容少量仍读取 JS 配置的工具链。
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fin: {
          deep: "#1a1a2e",
          indigo: "#16213e",
          accent: "#e94560",
          paper: "#f8f9fa",
          night: "#0f0f23",
          card: "#ffffff",
          "card-dark": "#1a1a2e",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-noto-sans-sc)",
          "system-ui",
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "12px",
        control: "8px",
      },
    },
  },
  plugins: [],
};

export default config;
