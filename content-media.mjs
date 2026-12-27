import { copyFileSync, existsSync, globSync, mkdirSync } from "node:fs";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Keep public URLs stable when a project or article owns the source file.
function collectMedia() {
  const assets = new Map();
  for (const file of globSync("content/{projects,articles}/*/{images,documents}/**/*.{webp,png,jpg,jpeg,avif,gif,svg,pdf}")) {
    const url = file.split(sep).slice(3).join("/");
    if (assets.has(url) || existsSync(join("public", url))) {
      throw new Error("Duplicate media URL /" + url + " in " + file);
    }
    assets.set(url, file);
  }
  return assets;
}

export default {
  name: "portfolio-media",
  hooks: {
    "astro:server:setup": ({ server }) => {
      const assets = collectMedia();
      server.middlewares.use((req, _res, next) => {
        const [path] = (req.url || "").split("?");
        const file = assets.get(path.slice(1));
        if (file) req.url = "/" + file.split(sep).join("/");
        next();
      });
    },
    "astro:build:done": ({ dir }) => {
      for (const [url, file] of collectMedia()) {
        const target = join(fileURLToPath(dir), url);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(file, target);
      }
    },
  },
};
