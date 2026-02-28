// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

import cloudflare from "@astrojs/cloudflare";

const isCapacitor = process.env.BUILD_TARGET === "capacitor";

// https://astro.build/config
export default defineConfig({
  output: isCapacitor ? "static" : "server",
  devToolbar: {
    enabled: false,
  },
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },

  ...(isCapacitor
    ? {}
    : {
        adapter: cloudflare({
          imageService: "compile",
          sessionKVBindingName: "VFDashboard",
        }),
      }),
});
