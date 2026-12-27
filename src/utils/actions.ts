document.querySelectorAll("pre").forEach((pre) => {
  const b = document.createElement("button");
  b.dataset.copy = pre.textContent || "";
  b.textContent = "Copy code";
  pre.before(b);
});
document
  .querySelectorAll<HTMLButtonElement>("[data-copy],#share")
  .forEach((b) => {
    const label = b.querySelector<HTMLElement>("[data-action-label]") ?? b;
    const original = label.innerHTML;
    let restore: number;
    b.onclick = async () => {
      if (b.id && navigator.share) {
        try {
          await navigator.share({ title: document.title, url: location.href });
          return;
        } catch (e) {
          if ((e as Error).name === "AbortError") return;
        }
      }
      const value = b.dataset.copy || location.href;
      try {
        await navigator.clipboard.writeText(value);
        label.textContent = "Copied!";
        clearTimeout(restore);
        restore = window.setTimeout(() => (label.innerHTML = original), 1600);
      } catch {
        prompt("Copy this text", value);
      }
    };
  });
const bar = document.querySelector("progress"),
  article = document.querySelector("article");
if (bar && article) {
  const update = () =>
    (bar.value = Math.min(
      1,
      scrollY /
        Math.max(1, article.offsetTop + article.offsetHeight - innerHeight),
    ));
  addEventListener("scroll", update, { passive: true });
  update();
}
