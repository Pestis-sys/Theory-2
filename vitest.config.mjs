// Config for Vitest, the test runner.
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
// Note: Vite 8 no longer bundles esbuild, so it was added as a dev dependency
// (pnpm add -D esbuild) to keep this config working as provided.
// Source: https://vite.dev/guide/migration
import { transformWithEsbuild } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [
    {
      // This project's .js files under src contain JSX, so treat them as JSX
      name: "treat-src-js-as-jsx",
      enforce: "pre",
      async transform(code, id) {
        if (!/src[\\/].*\.js$/.test(id) || id.includes("node_modules")) {
          return null;
        }

        return transformWithEsbuild(code, id, {
          loader: "jsx",
          jsx: "automatic",
        });
      },
    },
    react({
      include: /\.[jt]sx?$/,
    }),
  ],
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        ".js": "jsx",
      },
    },
  },
  resolve: {
    alias: {
      // Lets tests use the same "@/" imports as the app
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom", // fake browser for React components
    setupFiles: ["./src/test/setupTests.js"], // runs before the tests
    globals: true,
    css: true,
    restoreMocks: true,
  },
});