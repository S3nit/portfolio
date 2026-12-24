import type { APIRoute } from "astro";
import { link, path, published } from "./index";

const escapeXml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

export const sitemapResponse: APIRoute = async ({ site }) => {
  const entries = [...await published("projects"), ...await published("blog")];
  const routes = [
    ...["", "about/", "projects/", "blog/"].map((route) => link(route)),
    ...entries.filter((entry) => !entry.data.sample).map(path),
  ];
  const urls = [...new Set(routes)].map((route) => `  <url><loc>${escapeXml(new URL(route, site).href)}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
