// A marker occupies its own Markdown paragraph. Unplaced blocks stay below the prose.
const markers = Array.from(document.querySelectorAll(".prose p")).filter(
  (p) => !p.childElementCount,
);
for (const block of Array.from(
  document.querySelectorAll<HTMLElement>("[data-block]"),
)) {
  markers
    .find((p) => p.textContent?.trim() === block.dataset.block)
    ?.replaceWith(block);
}
