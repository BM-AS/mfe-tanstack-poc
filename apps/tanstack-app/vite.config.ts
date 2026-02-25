import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { microfrontends } from "@vercel/microfrontends/experimental/vite";
import viteReact from "@vitejs/plugin-react";

export default defineConfig({
  server: {
    port: 3001,
  },
  plugins: [
    tsConfigPaths(),
    microfrontends(),
    tanstackStart(),
    viteReact(),
  ],
});
