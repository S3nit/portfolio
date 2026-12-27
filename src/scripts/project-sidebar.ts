const layout = document.querySelector<HTMLElement>(".with-side");
if (
  layout &&
  typeof HTMLDialogElement !== "undefined" &&
  "showModal" in HTMLDialogElement.prototype
) {
  const desktop = matchMedia("(min-width:1100px)");
  const rail = layout.querySelector<HTMLElement>(".project-rail")!;
  const panels = [...rail.querySelectorAll<HTMLDialogElement>("dialog")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  layout.dataset.ready = "";

  for (const panel of panels) {
    const trigger = layout.querySelector<HTMLButtonElement>(
      '[data-sheet="' + panel.id + '"]',
    )!;
    const fold = panel.querySelector<HTMLButtonElement>(".fold")!;
    const body = panel.querySelector<HTMLElement>(".panel-body")!;
    const more = panel.querySelector<HTMLButtonElement>(".more");
    let folded = panel.dataset.collapsed === "true";
    let timer = 0;
    function applyFold() {
      const closed = desktop.matches && folded;
      panel.classList.toggle("folded", closed);
      fold.setAttribute("aria-expanded", String(!closed));
      body.inert = closed;
    }
    function adapt() {
      clearTimeout(timer);
      panel.classList.remove("leaving");
      if (panel.open) panel.close();
      if (desktop.matches) panel.open = true;
      applyFold();
    }
    function reveal() {
      if (desktop.matches) {
        folded = false;
        applyFold();
        if (rail.scrollHeight > rail.clientHeight)
          rail.scrollTop = panel.offsetTop;
      } else if (!panel.open) {
        panel.showModal();
        panel.scrollTop = 0;
      }
    }
    function dismiss() {
      if (!panel.matches(":modal") || panel.classList.contains("leaving"))
        return;
      if (location.hash === "#" + panel.id)
        history.replaceState(null, "", location.pathname + location.search);
      panel.classList.add("leaving");
      timer = window.setTimeout(
        () => {
          panel.close();
          panel.classList.remove("leaving");
        },
        motion.matches ? 0 : 190,
      );
    }
    trigger.onclick = reveal;
    panel.querySelector<HTMLButtonElement>(".dismiss")!.onclick = dismiss;
    panel.oncancel = (e) => {
      e.preventDefault();
      dismiss();
    };
    panel.addEventListener("click", (e) => {
      if (!panel.matches(":modal")) return;
      const bounds = panel.getBoundingClientRect();
      if (
        e.clientY < bounds.top ||
        e.clientX < bounds.left ||
        e.clientX > bounds.right
      ) {
        if (e.target === panel) dismiss();
      }
      if ((e.target as Element).closest('a[href^="#"]')) dismiss();
    });
    fold.onclick = () => {
      folded = !folded;
      applyFold();
    };
    if (more)
      more.onclick = () => {
        const all = panel.classList.toggle("all");
        more.setAttribute("aria-expanded", String(all));
        more.textContent = all
          ? "Show less"
          : "View all (" + more.dataset.count + ")";
      };
    panel.dataset.ready = "";
    desktop.addEventListener("change", adapt);
    adapt();
    const followHash = () => {
      if (location.hash === "#" + panel.id) reveal();
    };
    window.addEventListener("hashchange", followHash);
    followHash();
  }

  const links = [
    ...rail.querySelectorAll<HTMLAnchorElement>('li a[href^="#"]'),
  ];
  const headings = [...layout.querySelectorAll(".prose h2,.prose h3")];
  if (links.length) {
    let queued = false;
    const highlight = () => {
      queued = false;
      const active = headings
        .filter((h) => h.getBoundingClientRect().top <= 150)
        .pop();
      for (const link of links) {
        const current = !!active && link.hash === "#" + active.id;
        link.closest("li")!.classList.toggle("current", current);
        if (current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    const queue = () => {
      if (!queued) requestAnimationFrame(highlight);
      queued = true;
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    highlight();
  }
}
