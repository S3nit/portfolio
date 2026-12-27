import { copyFileSync, globSync, mkdirSync } from "node:fs";
import { dirname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Original public URLs are permanent, even if another entry reuses the name.
const legacy = {
  "projects/planty": [
    "images/planty.webp",
    "images/planty-illustration.webp",
    "images/planty-forecast.png",
    "images/planty-temperature-humidity.png",
    "images/planty-moisture.png",
    "documents/planty-report.pdf",
  ],
  "projects/line-robot": ["images/robot.svg"],
  "projects/pico": ["images/pico.svg"],
  "projects/perabots": ["images/perabots.svg"],
};

function collectMedia() {
  const assets = new Map();
  for (const file of globSync("content/{projects,articles}/*/**/*")) {
    const [, section, slug, ...tail] = file.split(sep);
    const path = tail.join("/");
    if (
      !/^(?:(?:images\/.*|cover|thumbnail)\.(?:webp|png|jpe?g|avif|gif|svg)|documents\/.+\.pdf|videos\/.+\.(?:mp4|webm)|models\/.+\.glb)$/i.test(
        path,
      )
    )
      continue;
    const prefix = (section === "articles" ? "blog" : "projects") + "/" + slug;
    assets.set(prefix + "/" + path, file);
    if (legacy[prefix]?.includes(path)) assets.set(path, file);
  }
  return assets;
}

export default {
  name: "portfolio-media",
  hooks: {
    "astro:server:setup": ({ server }) => {
      const assets = collectMedia();
      server.middlewares.use((req, _res, next) => {
        const path = (req.url || "").split("?")[0];
        const file = assets.get(decodeURI(path.slice(1)));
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
