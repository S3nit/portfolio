// Enhance only standalone Markdown images. Leave linked images and inline icons alone.
const images = document.querySelectorAll<HTMLImageElement>(".prose p > img:only-child");
for (const image of Array.from(images)) {
  const paragraph = image.parentElement!;
  if (paragraph.textContent?.trim()) continue;
  const figure = document.createElement("figure");
  figure.className = "inline-figure";
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-label", "Enlarge image: " + (image.alt || image.title));
  const caption = image.title;
  image.removeAttribute("title");
  paragraph.replaceWith(figure);
  trigger.append(image);
  figure.append(trigger);
  if (caption) {
    const label = document.createElement("figcaption");
    label.textContent = caption;
    figure.append(label);
  }
  trigger.addEventListener("click", () => {
    const dialog = document.createElement("dialog");
    dialog.className = "figure-viewer";
    dialog.setAttribute("aria-label", image.alt || "Expanded image");
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close ×";
    const full = document.createElement("img");
    full.src = image.currentSrc || image.src;
    full.alt = image.alt;
    const original = document.createElement("a");
    if (!/^https?:/.test(full.src)) return;
    original.href = full.src;
    original.target = "_blank";
    original.rel = "noopener noreferrer";
    original.textContent = "Open original ↗";
    dialog.append(full, original, close);
    document.body.append(dialog);
    dialog.addEventListener("close", () => dialog.remove(), { once:true });
    close.onclick = () => dialog.close();
    dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
    dialog.showModal();
    close.focus({preventScroll:true});
  });
}
