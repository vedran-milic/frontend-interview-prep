import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // GitHub Pages serves the site under /frontend-interview-prep/.
  // Local `npm run dev` keeps the root path.
  base: process.env.GITHUB_PAGES === "true" ? "/frontend-interview-prep/" : "/",
  plugins: [vue()],
});
