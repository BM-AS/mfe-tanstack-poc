// app.config.ts
import { defineConfig } from "@tanstack/start/config";
import { microfrontends } from "@vercel/microfrontends/experimental/vite";
import tsConfigPaths from "vite-tsconfig-paths";
var app_config_default = defineConfig({
  server: {
    preset: "vercel"
  },
  vite: {
    plugins: () => [
      tsConfigPaths(),
      microfrontends()
    ]
  },
  tsr: {
    appDirectory: "app",
    routesDirectory: "app/routes"
  }
});
export {
  app_config_default as default
};
