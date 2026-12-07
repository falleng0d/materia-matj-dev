import { defineConfig } from "astro/config";

import react from "@astrojs/react";

const publicUrl = new URL(process.env.PAGES_URL || "http://localhost:3000");

export default defineConfig({
  integrations: [react()],
  site: publicUrl.origin,
  base: publicUrl.pathname.replace(/\/$/, "") || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
