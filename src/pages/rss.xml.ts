import { published, path } from "../utils";
import { profile } from "../data/profile";
import type { APIRoute } from "astro";
const xml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export const GET: APIRoute = async ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(profile.name)}</title><link>${new URL(import.meta.env.BASE_URL, site)}</link><description>${xml(profile.intro)}</description>${(await published("blog")).map((e) => `<item><title>${xml(e.data.title)}</title><guid>${new URL(path(e), site)}</guid><link>${new URL(path(e), site)}</link><description>${xml(e.data.summary)}</description><pubDate>${e.data.date.toUTCString()}</pubDate></item>`).join("")}</channel></rss>`,
  );
