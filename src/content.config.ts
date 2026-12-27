import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
const common = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  date: z.coerce.date(),
  category: z.string(),
  tags: z.array(z.string()),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
  simulations: z.array(z.object({
    id: z.string().regex(/^[a-z0-9_-]+$/),
    type: z.literal("custom"),
    title: z.string().min(1),
    source: z.string().regex(/^(?:\.\/)?simulations\/[a-z0-9_-]+\/index\.html$/),
    height: z.number().int().min(180).max(1400).default(450),
    description: z.string().optional(),
  })).refine(items => new Set(items.map(item => item.id)).size === items.length, "Use unique simulation IDs").optional(),
  models: z.array(z.object({
    id: z.string().regex(/^[a-z0-9_-]+$/),
    title: z.string().min(1),
    file: z.string().regex(/\.glb$/i),
    poster: z.string().optional(),
    autoRotate: z.boolean().default(false),
    annotations: z.array(z.object({
      name: z.string().min(1),
      position: z.string().min(1),
      description: z.string().min(1),
    })).default([]),
  })).optional(),
  pdfs: z.array(z.object({
    title: z.string().trim().min(1),
    file: z.string().regex(/^(?:https:\/\/|(?:\.?\/)?[\w-])[^\\]*$/),
  })).optional(),
  discussion: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
});
const linkedinProfile = z.url().refine(value => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port &&
      /^(?:[a-z]{2,3}\.|www\.)?linkedin\.com$/i.test(url.hostname) &&
      /^\/in\/[^/]+\/?$/i.test(url.pathname);
  } catch { return false; }
}, "Use a personal LinkedIn profile URL (https://www.linkedin.com/in/...)");

const contributorAvatar = z.string().trim().min(1).refine(value => {
  if (/^https:\/\//i.test(value)) {
    try { return new URL(value).protocol === "https:"; } catch { return false; }
  }
  return /^(?:\.?\/)?[\w-][^:\\]*$/.test(value) && !value.split("/").includes("..");
}, "Use a public-relative image path or direct HTTPS image URL");

const contributor = z.union([
  linkedinProfile,
  z.object({
    linkedin: linkedinProfile.optional(),
    name: z.string().trim().min(1).optional(),
    avatar: contributorAvatar.optional(),
  }).refine(person => Boolean(person.linkedin || person.name), "Provide a contributor name or LinkedIn URL"),
]);

// Keep /projects/<slug>/ and /blog/<slug>/ stable when moving to index files.
const folders = (base: string) => glob({
  base,
  pattern: "*/index.{md,mdx}",
  generateId: ({ entry }) => entry.split("/")[0],
});

const label = z.string().trim().min(1);
const panel = z.object({
  title: label,
  description: label.optional(),
  position: z.enum(["before", "after"]).optional(),
  placement: z.enum(["inline", "sidebar"]).optional(),
  collapsed: z.boolean().default(false),
  limit: z.number().int().positive().default(3),
});
const destination = z.union([
  z.url({protocol: /^https$/}),
  z.string().regex(/^#[a-zA-Z0-9_-]+$/),
]);

export const collections = {
  projects: defineCollection({
    loader: folders("./content/projects"),
    schema: common.extend({
      cover: z.string().default(""),
      autoCarousel: z.boolean().default(false),
      thumbnail: z.string().optional(),
      coverFit: z.enum(["cover", "contain"]).default("cover"),
      projectCarousel: z.object({
        interval: z.number().int().min(2000).max(60000).default(5000),
        autoplay: z.boolean().default(true),
        slides: z.array(z.object({
          image: z.string().trim().min(1).refine(value => /^https:\/\/[^\s]+$/i.test(value) || /^(?:\.?\/)?[\w-][^:\\\\]*$/.test(value), "Use a public-relative image path or a direct HTTPS image URL"),
          alt: z.string().optional(),
          caption: z.string().optional(),
          fit: z.enum(["contain", "cover"]).default("contain"),
        })).min(1),
      }).optional(),
      status: z.string(),
      period: z.string().trim().min(1).optional(),
      repo: z.url().optional(),
      contributors: z.union([z.literal(false), z.array(contributor)]).default([]),
      live: z.url().optional(),
      gallery: z
        .array(z.object({ image: z.string(), caption: z.string() }))
        .optional(),
      video: z.string().optional(),
      sidebar: z.object({
        position: z.enum(["left", "right"]).default("right"),
        sticky: z.boolean().default(true),
      }).optional(),
      timeline: panel.extend({
        title: label.default("Development timeline"),
        steps: z.array(z.object({
          title: label,
          date: label.optional(),
          description: label.optional(),
          status: z.enum(["completed", "active", "planned"]).optional(),
          link: destination.optional(),
        })).min(1),
      }).optional(),
      downloads: panel.extend({
        title: label.default("Downloads"),
        items: z.array(z.object({
          title: label,
          file: label,
          group: label.optional(),
          description: label.optional(),
          version: label.optional(),
          size: label.optional(),
        })).optional(),
      }).optional(),
      workflow: z.object({
        title: z.string().trim().min(1).optional(),
        connections: z.string().trim().min(1).optional(),
        steps: z.array(z.object({
          id: z.string().regex(/^[a-z][a-z0-9_-]*$/).optional(),
          title: z.string().trim().min(1),
          detail: z.string().optional(),
        })).min(2),
        feedback: z.string().trim().min(1).optional(),
      }).optional(),
    }),
  }),
  blog: defineCollection({
    loader: folders("./content/articles"),
    schema: common,
  }),
};
