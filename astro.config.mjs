import { defineConfig } from "astro/config";

// Static site: Vercel serves the built pages directly, no adapter needed.
// `site` is the production address, used for canonical links.
export default defineConfig({
  site: "https://order-portfolio-website.vercel.app",
});
