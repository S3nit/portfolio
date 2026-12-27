import { readFileSync, writeFileSync, lstatSync, copyFileSync, globSync, mkdirSync } from "node:fs";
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

// Serve HTML as data. Only the isolated frame should execute the document.
const types = {
  js:"text/javascript", mjs:"text/javascript", css:"text/css", json:"application/json",
  wasm:"application/wasm", glb:"model/gltf-binary", gltf:"model/gltf+json",
  bin:"application/octet-stream", png:"image/png", webp:"image/webp", jpg:"image/jpeg",
  jpeg:"image/jpeg", gif:"image/gif", avif:"image/avif", woff2:"font/woff2", csv:"text/csv",
};
const encodePage = file => JSON.stringify(readFileSync(file, "utf8"));

export const downloadFile = /^downloads\/(?:[\w-][\w .-]*\/)*[\w-][\w .-]*\.(zip|7z|pdf|csv|json|txt|xlsx|stl|step|stp|obj|glb|dxf|dwg|kicad_pcb|kicad_sch|png|jpe?g|webp|ino|py|cpp|h)$/i;

function collectMedia() {
  const assets = new Map();
  for (const file of globSync("content/{projects,articles}/*/**/*")) {
    const [, section, slug, ...tail] = file.split(sep);
    const path = tail.join("/");
    const prefix = (section === "articles" ? "blog" : "projects") + "/" + slug;
    if (downloadFile.test(path)) {
      if (lstatSync(file).isFile()) assets.set(prefix + "/" + path, file);
      continue;
    }
    if (/^simulations\/[a-z0-9_-]+\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*$/.test(path)) {
      if (!lstatSync(file).isFile()) continue;
      const page = /^simulations\/[^/]+\/index\.html$/.test(path);
      if (page || (Object.hasOwn(types, path.split(".").pop()) && !path.endsWith("/index.html.json")))
        assets.set(prefix + "/" + path + (page ? ".json" : ""), file);
      continue;
    }
    if (
      !/^(?:(?:images\/.*|cover|thumbnail)\.(?:webp|png|jpe?g|avif|gif|svg)|documents\/.+\.pdf|videos\/.+\.(?:mp4|webm)|models\/.+\.glb)$/i.test(
        path,
      )
    )
      continue;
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
        if (file && path.includes("/simulations/")) {
          _res.setHeader("Content-Type", types[path.split(".").pop()]);
          _res.setHeader("Access-Control-Allow-Origin", "*");
          _res.end(file.endsWith(".html") ? encodePage(file) : readFileSync(file));
          return;
        }
        if (file) req.url = "/" + file.split(sep).join("/");
        next();
      });
    },
    "astro:build:done": ({ dir }) => {
      for (const [url, file] of collectMedia()) {
        const target = join(fileURLToPath(dir), url);
        mkdirSync(dirname(target), { recursive: true });
        if (file.endsWith(".html")) writeFileSync(target, encodePage(file));
        else copyFileSync(file, target);
      }
    },
  },
};
