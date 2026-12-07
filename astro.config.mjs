import { defineConfig } from "astro/config";

const publicUrl = new URL(process.env.PAGES_URL || "http://localhost:3000");

export default defineConfig({
  site: publicUrl.origin,
  base: publicUrl.pathname.replace(/\/$/, "") || "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
