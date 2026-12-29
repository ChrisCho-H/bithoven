import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import wasm from "vite-plugin-wasm";
import topLevelAwait from "vite-plugin-top-level-await";

export default defineConfig({
  plugins: [
    react(),
    wasm(), // Add the wasm plugin
    topLevelAwait(), // Add the top-level-await plugin
  ],
  base: "/bithoven/ide",
  // The examples live in ../example.
  server: { fs: { allow: [".."] } },
});
