import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Read only published article prose. Never index raw MDX, draft files or comments.
export default {
  name: "miu-search",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const root = fileURLToPath(dir);
      const index = {};
      async function visit(folder) {
        for (const file of await readdir(folder, { withFileTypes: true })) {
          const full = join(folder, file.name);
          if (file.isDirectory()) { await visit(full); continue; }
          if (file.name !== "index.html") continue;
          const key = relative(root, folder).split(sep).join("/");
          if (!/^(projects|blog)\//.test(key)) continue;
          const html = await readFile(full, "utf8");
          const prose = html.split('class="prose"')[1]?.split('data-miu-end')[0];
          if (!prose || !html.includes("data-miu-end")) continue;
          const clean = prose.replace(/<(script|style|pre|svg|math)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
          index[key] = Array.from(clean.matchAll(/<(h[2-6]|p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi),
            ([,,body]) => body.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()).filter(text=>text && !/^::(?:model|simulation)\[/.test(text));
        }
      }
      await visit(root);
      await writeFile(join(root, "miu-search.json"), JSON.stringify(index));
    }
  }
};
