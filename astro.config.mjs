import { napiImageService } from "@astrojs/image-napi";
import partytown from "@astrojs/partytown";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://renansigolo.com",
  security: {
    csp: true,
  },
  image: {
    service: napiImageService(),
  },
  integrations: [
    sitemap(),
    partytown({
      config: {
        forward: ["dataLayer.push"],
      },
    }),
    icon({
      iconDir: "src/assets/icons",
    }),
  ],
});
