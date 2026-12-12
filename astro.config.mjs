// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { env } from "node:process";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: env.SITE_URL,
  integrations: env.SITE_URL
    ? [
        sitemap({
          // Exclude the root redirect and sample project details.
          filter: (url) =>
            [1, 2].includes(
              new URL(url).pathname.split("/").filter(Boolean).length,
            ),
        }),
      ]
    : [],
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
  },
});
