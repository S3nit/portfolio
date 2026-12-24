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
  pdfs: z.array(z.object({
    title: z.string().trim().min(1),
    file: z.string().regex(/^(?:https:\/\/|\/?[\w-])[^\\]*$/),
  })).optional(),
  discussion: z
    .string()
    .regex(/^[a-z0-9-]+$/)
    .optional(),
});
export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    schema: common.extend({
      cover: z.string(),
      thumbnail: z.string().optional(),
      coverFit: z.enum(["cover", "contain"]).default("cover"),
      status: z.string(),
      period: z.string().trim().min(1).optional(),
      repo: z.url().optional(),
      live: z.url().optional(),
      gallery: z
        .array(z.object({ image: z.string(), caption: z.string() }))
        .optional(),
      video: z.string().optional(),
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
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: common,
  }),
};
