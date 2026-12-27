import { downloadFile } from "../../content-media.mjs";
import { existsSync, globSync, lstatSync } from "node:fs";
import { sep } from "node:path";
import type { Entry } from "./index";

const image = /\.(webp|png|jpe?g|avif|gif|svg)$/i;
const order = new Intl.Collator("en", { numeric: true });

export function withMedia<T extends Entry>(entry: T): T {
  const prefix = entry.collection + "/" + entry.id + "/";
  const folder =
    "content/" +
    (entry.collection === "blog" ? "articles" : "projects") +
    "/" +
    entry.id;
  const files = globSync("**/*", { cwd: folder })
    .map((f) => f.split(sep).join("/"))
    .sort(order.compare);
  function resolve(path: string) {
    if (/^https:\/\//i.test(path)) return path;
    const local = path.replace(/^\.\//, "");
    if (local.split("/").includes(".."))
      throw new Error("Invalid asset path: " + path);
    if (files.includes(local)) {
      if (
        !/^(?:(?:images\/.*|cover|thumbnail)\.(?:webp|png|jpe?g|avif|gif|svg)|documents\/.+\.pdf|videos\/.+\.(?:mp4|webm)|models\/.+\.glb)$/i.test(
          local,
        )
      )
        throw new Error(
          folder + ": unsupported media location or format " + local,
        );
      return prefix + local;
    }
    if (
      !path.startsWith("./") &&
      existsSync("public/" + path.replace(/^\//, ""))
    )
      return path;
    throw new Error(folder + ": missing asset " + path);
  }
  const result = structuredClone(entry.data);
  for (const sim of result.simulations ?? []) {
    const local = sim.source.replace(/^\.\//, "");
    if (!files.includes(local)) throw new Error("Missing simulation: " + folder + "/" + local);
    sim.source = prefix + local + ".json";
  }
  result.pdfs =
    result.pdfs?.map((doc) => ({ ...doc, file: resolve(doc.file) })) ??
    files
      .filter((f) => /^documents\/.+\.pdf$/i.test(f))
      .map((f) => ({
        file: resolve(f),
        title: f.split("/").pop()!.slice(0, -4).replace(/[-_]+/g, " "),
      }));
  result.models ??= files
    .filter((f) => /^models\/[a-z0-9_-]+\.glb$/.test(f))
    .map((f) => {
      const id = f.slice(7, -4);
      return {
        id,
        title: id.replace(/[-_]/g, " "),
        file: f,
        autoRotate: false,
        annotations: [],
      };
    });
  const modelIds = new Set<string>();
  for (const model of result.models) {
    if (modelIds.has(model.id))
      throw new Error(folder + ": duplicate model " + model.id);
    modelIds.add(model.id);
    model.file = resolve(model.file);
    if (model.poster) model.poster = resolve(model.poster);
  }
  if ("cover" in result) {
    if (result.downloads) {
      const downloads = result.downloads;
      downloads.items ??= files.filter(f => downloadFile.test(f)).map(file => ({
        file, title: file.split("/").pop()!.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
      }));
      for (const item of downloads.items) {
        if (item.file.startsWith("https://") && new URL(item.file).protocol === "https:") continue;
        const local = item.file.replace(/^\.\//, "");
        if (!files.includes(local) || !lstatSync(folder + "/" + local).isFile())
          throw new Error(folder + ": missing download " + item.file);
        item.file = downloadFile.test(local) ? prefix + local : resolve(item.file);
        const bytes = lstatSync(folder + "/" + local).size;
        item.size = bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + " MB"
          : bytes >= 1024 ? Math.round(bytes / 1024) + " KB" : bytes + " B";
      }
    }
    const images = files.filter(
      (f) => f.startsWith("images/") && image.test(f),
    );
    const named = (name: string) =>
      files.find(
        (f) =>
          image.test(f) &&
          [name, "images/" + name].includes(f.slice(0, f.lastIndexOf("."))),
      );
    const thumb = result.thumbnail || named("thumbnail");
    const numbered = images.filter((f) => /^images\/\d/.test(f));
    const cover =
      result.cover || named("cover") || numbered[0] || images[0] || thumb;
    if (!cover)
      throw new Error(
        folder + ": add a cover image or set cover in front matter",
      );
    result.cover = resolve(cover);
    if (thumb) result.thumbnail = resolve(thumb);
    if (result.projectCarousel) {
      for (const slide of result.projectCarousel.slides)
        slide.image = resolve(slide.image);
    } else if (result.autoCarousel && numbered.length) {
      result.projectCarousel = {
        interval: 5000,
        autoplay: true,
        slides: numbered.map((f) => ({
          image: resolve(f),
          fit: "contain" as const,
        })),
      };
    }
    for (const item of result.gallery ?? []) item.image = resolve(item.image);
    if (result.video) result.video = resolve(result.video);
    for (const person of result.contributors || []) {
      if (typeof person !== "string" && person.avatar)
        person.avatar = resolve(person.avatar);
    }
  }
  return { ...entry, data: result };
}
