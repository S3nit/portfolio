import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import math from "remark-math";
import katex from "rehype-katex";
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split("/") || [];
const url = new URL(
  process.env.SITE_URL ||
    (owner
      ? `https://${owner}.github.io/${repo?.toLowerCase() === owner.toLowerCase() + ".github.io" ? "" : repo + "/"}`
      : "http://localhost:4321/"),
);
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
  vite: { plugins: [tailwind()] },
  markdown: {
    processor: unified({ remarkPlugins: [math], rehypePlugins: [katex] }),
  },
  devToolbar: { enabled: false },
});
