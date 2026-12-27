import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import contentMedia from "./content-media.mjs";
import miuIndex from "./miu-index.mjs";
import mdx from "@astrojs/mdx";
import tailwind from "@tailwindcss/vite";
import math from "remark-math";
import katex from "rehype-katex";
const [owner, repo] = process.env.GITHUB_REPOSITORY?.split("/") || [];
const url = new URL(
  process.env.SITE_URL ||
    (process.env.GITHUB_REPOSITORY?.toLowerCase() === "s3nit/portfolio" ? "https://senithusethmin.social/" : undefined) ||
    (owner
      ? `https://${owner}.github.io/${repo?.toLowerCase() === owner.toLowerCase() + ".github.io" ? "" : repo + "/"}`
      : "http://localhost:4321/"),
);
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: "always",
  integrations: [mdx(), contentMedia, miuIndex],
  vite: { plugins: [tailwind()] },
  markdown: {
    processor: unified({ remarkPlugins: [math], rehypePlugins: [katex] }),
  },
  devToolbar: { enabled: false },
});
