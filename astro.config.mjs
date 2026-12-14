import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://syngajewski.com",
  // URLs without a trailing slash: /cv, /blog/post (built as cv.html, blog/post.html).
  trailingSlash: "never",
  build: { format: "file" },
  server: {
    host: "0.0.0.0",
    port: 4321
  }
});
