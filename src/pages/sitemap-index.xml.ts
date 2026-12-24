import type { APIRoute } from "astro";
import { link } from "../utils";

// Keep the previous sitemap index URL valid for existing submissions.
export const GET: APIRoute = ({ site }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL(link("sitemap.xml"), site).href.replaceAll("&", "&amp;")}</loc></sitemap></sitemapindex>\n`,
  { headers: { "Content-Type": "application/xml; charset=utf-8" } },
);
