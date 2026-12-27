const motion = matchMedia("(prefers-reduced-motion: reduce)");
const currentTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
for (const card of document.querySelectorAll<HTMLElement>(".custom-sim")) {
  const frame = card.querySelector("iframe")!;
  const status = card.querySelector("span")!;
  const expand = card.querySelector<HTMLButtonElement>("[data-expand]")!;
  const source = new URL(card.dataset.src!, location.href);
  let visible = false;
  let started = false;
  let pending: AbortController | undefined;

  function sync() {
    frame.contentWindow?.postMessage(
      {
        type: "portfolio:simulation",
        theme: currentTheme(),
        visible: visible && !document.hidden,
        reducedMotion: motion.matches,
      },
      "*",
    );
  }
  async function load() {
    started = true;
    pending?.abort();
    const request = (pending = new AbortController());
    status.hidden = false;
    frame.hidden = true;
    status.textContent = "Loading simulation…";
    try {
      const response = await fetch(source, {
        signal: request.signal,
        mode: "same-origin",
      });
      if (!response.ok) throw Error();
      const html = await response.json();
      if (typeof html !== "string" || !html.trim()) throw Error();
      if (request.signal.aborted) return;
      const base = new URL(".", source).href;
      const bridge = `<base href="${base}"><meta name="referrer" content="no-referrer">
        <script>
          document.documentElement.dataset.theme = document.documentElement.style.colorScheme = "${currentTheme()}";
          addEventListener("message", e => {
            if (e.source !== parent || e.data?.type !== "portfolio:simulation") return;
            const root = document.documentElement;
            root.dataset.theme = root.style.colorScheme = e.data.theme;
            dispatchEvent(new CustomEvent("portfolio:simulation",{detail:e.data}));
          });
          addEventListener("keydown", e => {
            if (e.key === "Escape") parent.postMessage("simulation:close","*");
          });
        </script>`;
      const head = /<head(?:\s[^>]*)?>/i;
      frame.srcdoc = head.test(html)
        ? html.replace(head, (match) => match + bridge)
        : "<!doctype html>" + bridge + html.replace(/^\s*<!doctype html>/i, "");
      status.hidden = true;
      frame.hidden = false;
    } catch {
      if (!request.signal.aborted)
        status.textContent = "Couldn’t load this demo. Press reset to retry.";
    }
  }
  function resize(open: boolean) {
    card.classList.toggle("expanded", open);
    expand.setAttribute("aria-expanded", String(open));
    expand.title = (open ? "Collapse" : "Expand") + " simulation";
    expand.setAttribute("aria-label", expand.title);
    if (!open) expand.focus({ preventScroll: true });
  }
  expand.onclick = () => {
    if (document.fullscreenElement === card) void document.exitFullscreen();
    else if (card.classList.contains("expanded")) resize(false);
    else {
      resize(true);
      card.requestFullscreen?.().catch(() => {
        /* Retain viewport mode on mobile. */
      });
    }
  };
  document.addEventListener("fullscreenchange", () => resizeIfClosed());
  function resizeIfClosed() {
    if (!document.fullscreenElement && card.classList.contains("expanded"))
      resize(false);
  }
  window.addEventListener("message", (e) => {
    if (e.source === frame.contentWindow && e.data === "simulation:close")
      resizeIfClosed();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") resizeIfClosed();
  });
  card.querySelector("[data-reset]")!.addEventListener("click", load);
  frame.addEventListener("load", sync);
  new MutationObserver(sync).observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !started) void load();
    sync();
  }).observe(card);
}
