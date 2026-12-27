for (const card of Array.from(
  document.querySelectorAll<HTMLElement>(".model-card"),
)) {
  const get = (selector: string) =>
    card.querySelector<HTMLButtonElement>(selector)!;
  const launch = get(".launch"),
    status = get(".note");
  const hint = status.textContent;
  launch.onclick = async () => {
    launch.disabled = true;
    status.textContent = "Loading model…";
    const fail = () => {
      status.textContent =
        "3D preview unavailable. Open the model in a GLB viewer.";
      get(".fallback").hidden = false;
      launch.hidden = !launch.querySelector("img");
      launch.querySelector("span")!.hidden = true;
    };
    try {
      if (!document.createElement("canvas").getContext("webgl2")) return fail();
      await import("@google/model-viewer");
      const viewer = document.createElement("model-viewer");
      viewer.alt = card.querySelector("figcaption")!.textContent!.trim();
      viewer.cameraControls = true;
      viewer.cameraOrbit = "32deg 55deg auto";
      viewer.setAttribute("touch-action", "pan-y");
      viewer.setAttribute("shadow-intensity", "1");
      const spin = get(".spin"),
        play = get(".play"),
        expand = get(".expand");
      const rotate = (on: boolean) => {
        viewer.autoRotate = on;
        spin.setAttribute("aria-pressed", String(on));
      };
      const labels = Array.from(
        card.querySelectorAll<HTMLButtonElement>("[data-point]"),
      );
      for (const [i, label] of labels.entries()) {
        const pin = document.createElement("button");
        pin.slot = "hotspot-" + i;
        pin.className = "pin";
        pin.textContent = String(i + 1);
        pin.dataset.position = label.dataset.point;
        pin.setAttribute("aria-label", label.textContent!);
        pin.onclick = label.onclick = () => {
          rotate(false);
          labels.forEach((item) =>
            item.setAttribute("aria-pressed", String(item === label)),
          );
          status.textContent = label.dataset.info!;
        };
        viewer.append(pin);
      }
      viewer.addEventListener("error", () => {
        viewer.remove();
        fail();
      });
      viewer.addEventListener("load", () => {
        launch.hidden = true;
        get(".controls").hidden = false;
        get(".notes").hidden = !labels.length;
        play.hidden = !viewer.availableAnimations.length;
        status.textContent = hint;
        rotate(
          card.dataset.rotate === "true" &&
            !matchMedia("(prefers-reduced-motion:reduce)").matches,
        );
      });
      spin.onclick = () => rotate(!viewer.autoRotate);
      play.onclick = () => {
        if (viewer.paused) viewer.play();
        else viewer.pause();
        play.textContent = viewer.paused ? "Play animation" : "Pause animation";
      };
      get(".reset").onclick = () => {
        rotate(false);
        viewer.cameraTarget = "auto auto auto";
        viewer.cameraOrbit = "32deg 55deg auto";
        viewer.fieldOfView = "auto";
        labels.forEach((label) => label.setAttribute("aria-pressed", "false"));
        status.textContent = hint;
      };
      const resize = (large: boolean) => {
        card.classList.toggle("expanded", large);
        expand.title = large ? "Exit expanded view" : "Expand viewer";
        expand.setAttribute("aria-label", expand.title);
      };
      expand.onclick = () => resize(!card.classList.contains("expanded"));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") resize(false);
      });
      viewer.src = card.dataset.file!;
      get(".viewport").append(viewer);
    } catch {
      fail();
    }
  };
}
