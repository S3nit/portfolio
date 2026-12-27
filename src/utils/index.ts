import { withMedia } from "./entry-media";
import { getCollection, type CollectionEntry } from "astro:content";
export type Entry = CollectionEntry<"projects"> | CollectionEntry<"blog">;
export const link = (path = "") =>
  /^https:\/\//i.test(path) ? path : import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
export const path = (e: Entry) => link(e.collection + "/" + e.id + "/");
export const date = (e: Entry) =>
  e.data.date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
export const minutes = (e: Entry) =>
  Math.max(1, Math.ceil((e.body || "").split(/\s+/).length / 210)) +
  " min read";
export const published = async <T extends "projects" | "blog">(key: T) =>
  (await getCollection(key))
    .filter((e) => !e.data.draft)
    .map(entry => withMedia(entry))
    .sort((a, b) => +b.data.date - +a.data.date);
