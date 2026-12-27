import assert from "node:assert/strict";
import { withMedia } from "./src/utils/entry-media.ts";
import fs from "node:fs";
import media from "./content-media.mjs";
const before = process.cwd();
const tmp = fs.mkdtempSync("/tmp/asset-test-");
try {
  process.chdir(tmp);
  for (const id of ["first", "second"]) {
    const path = "content/projects/" + id + "/";
    fs.mkdirSync(path + "images", { recursive: true });
    fs.mkdirSync(path + "documents");
    for (const file of [
      "thumbnail.webp",
      "images/cover.webp",
      "images/10.png",
      "images/2.png",
      "documents/guide.pdf",
    ])
      fs.writeFileSync(path + file, id);
    const data = withMedia({
      id,
      collection: "projects",
      data: { cover: "", autoCarousel: true },
    }).data;
    const url = "projects/" + id + "/";
    assert.equal(data.cover, url + "images/cover.webp");
    assert.equal(data.thumbnail, url + "thumbnail.webp");
    assert.deepEqual(
      data.projectCarousel.slides.map((s) => s.image),
      [url + "images/2.png", url + "images/10.png"],
    );
    assert.equal(data.pdfs[0].file, url + "documents/guide.pdf");
    assert.throws(
      () =>
        withMedia({
          id,
          collection: "projects",
          data: { cover: "./images/missing.png" },
        }),
      /missing asset/,
    );
  }
  media.hooks["astro:build:done"]({ dir: new URL("file://" + tmp + "/dist/") });
  for (const id of ["first", "second"])
    assert.equal(
      fs.readFileSync("dist/projects/" + id + "/images/cover.webp", "utf8"),
      id,
    );
  console.log("Discovery, ordering, validation and isolation passed");
} finally {
  process.chdir(before);
  fs.rmSync(tmp, { recursive: true });
}
