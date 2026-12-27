const card = document.querySelector("main");
const canvas = card.querySelector("canvas");
const ctx = canvas.getContext("2d");
const controls = Array.from(card.querySelectorAll("input"));
const readout = card.querySelector("strong");
const settings = {};
let ink = "",
  accent = "",
  line = "",
  muted = "",
  surface = "";
function colors() {
  const styles = getComputedStyle(card);
  [ink, accent, line, muted, surface] = [
    "--ink",
    "--blue",
    "--line",
    "--muted",
    "--surface",
  ].map((k) => styles.getPropertyValue(k).trim());
  paint();
}
function paint() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(devicePixelRatio, 2);
  if (
    canvas.width !== Math.round(w * scale) ||
    canvas.height !== Math.round(h * scale)
  ) {
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const rect = (a, b, width, height, color, r = 4) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(a, b, width, height, r);
    ctx.fill();
  };
  const { left, centre, right } = settings;
  const sum = left + centre + right;
  const offset = sum > 5 ? (right - left) / sum : null;
  const unit = Math.min(w * 0.32, 175);
  ctx.textAlign = "center";
  ctx.font = "12px system-ui";
  [left, centre, right].forEach((level, i) => {
    const at = w / 2 + (i - 1) * unit;
    rect(at - 23, 20, 46, h - 86, line);
    if (level)
      rect(
        at - 23,
        h - 66 - ((h - 86) * level) / 100,
        46,
        ((h - 86) * level) / 100,
        accent,
      );
    ctx.fillStyle = muted;
    ctx.fillText(["−1", "0", "+1"][i], at, h - 45);
  });
  rect(w / 2 - unit, h - 26, unit * 2, 3, line);
  if (offset !== null) rect(w / 2 + offset * unit - 7, h - 32, 14, 14, ink, 7);
  readout.textContent = offset === null ? "Line lost" : offset.toFixed(2);
}
for (const input of controls) {
  const update = () => {
    settings[input.name] = input.valueAsNumber;
    input.parentElement.querySelector("output").value = input.value;
  };
  input.oninput = () => {
    update();
    paint();
  };
  update();
}
new ResizeObserver(paint).observe(canvas);
window.addEventListener("portfolio:simulation", colors);
colors();
