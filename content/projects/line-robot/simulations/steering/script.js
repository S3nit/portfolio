const card = document.querySelector("main");
const canvas = card.querySelector("canvas");
const ctx = canvas.getContext("2d");
const controls = Array.from(card.querySelectorAll("input"));
const readout = card.querySelector("strong");
const run = card.querySelector(".run");
const settings = {};
const clamp = (x, limit) => Math.min(limit, Math.max(-limit, x));
const track = (x) => 6 * Math.sin(x / 21) + 1.5 * Math.sin(x / 9);
let x = 0,
  y = 0,
  heading = 0,
  integral = 0,
  derivative = 0,
  error = 0,
  previous = 0;
let running = false,
  visible = true,
  lost = false,
  frame = 0,
  last = 0,
  elapsed = 0;
let ink = "",
  accent = "",
  line = "",
  muted = "",
  surface = "";
const history = [];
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
function sample() {
  // Six centimetres from the axle to the front sensor bar.
  return track(x + 6 * Math.cos(heading)) - y - 6 * Math.sin(heading);
}
function advance(dt) {
  error = sample();
  if (Math.abs(error) > 6 || Math.abs(heading) > 1.5) {
    lost = true;
    running = false;
    run.textContent = "Retry";
    return;
  }
  integral = clamp(integral + error * dt, 10);
  derivative +=
    ((error - previous) / dt - derivative) * (1 - Math.exp(-20 * dt));
  previous = error;
  const turn = clamp(
    (settings.kp * error + settings.ki * integral + settings.kd * derivative) /
      5,
    4,
  );
  heading += turn * dt;
  x += Math.cos(heading) * settings.speed * dt;
  y += Math.sin(heading) * settings.speed * dt;
  history.push(error);
  if (history.length > 300) history.shift();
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
  const area = h - 78,
    unit = Math.min(w / 51, area / 32);
  const anchor = w * 0.29;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w, area);
  ctx.clip();
  ctx.fillStyle = line;
  for (let i = (-x * unit) % 22; i < w; i += 22)
    for (let j = 9; j < area; j += 22) ctx.fillRect(i, j, 1.5, 1.5);
  ctx.beginPath();
  ctx.lineWidth = 7;
  ctx.strokeStyle = ink;
  for (let i = 0; i <= w + 2; i += 2)
    ctx.lineTo(i, area / 2 + unit * track(x + (i - anchor) / unit));
  ctx.stroke();
  ctx.translate(anchor, area / 2 + unit * y);
  ctx.rotate(heading);
  const k = Math.min(unit, 10);
  ctx.scale(k, k);
  rect(-5, -4, 10, 8, accent, 0.9);
  rect(-2, -5, 4, 1.5, ink, 0.4);
  rect(-2, 3.5, 4, 1.5, ink, 0.4);
  rect(-3, -2, 4, 4, surface, 0.5);
  rect(4, -0.6, 2, 1.2, accent, 0.2);
  rect(5.5, -6, 1.1, 12, ink, 0.3);
  for (let i = -6; i <= 6; i += 2)
    rect(
      5.8,
      i - 0.28,
      0.54,
      0.56,
      Math.abs(error - i) < 1.1 ? "#ffb02e" : surface,
      0.12,
    );
  ctx.restore();
  rect(0, area, w, 78, surface, 0);
  rect(16, area + 39, w - 32, 1, line, 0);
  ctx.beginPath();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  history.forEach((v, i) =>
    ctx.lineTo(
      16 + ((300 - history.length + i) * (w - 32)) / 299,
      area + 39 + v * 5,
    ),
  );
  ctx.stroke();
  readout.textContent = lost ? "Line lost" : error.toFixed(2) + " cm";
}
function tick(now) {
  elapsed += last ? Math.min((now - last) / 1000, 0.08) : 0;
  last = now;
  while (elapsed >= 1 / 60 && running) {
    advance(1 / 60);
    elapsed -= 1 / 60;
  }
  paint();
  if (running) frame = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(frame);
  last = 0;
  if (running && visible && !document.hidden)
    frame = requestAnimationFrame(tick);
}
function reset() {
  running = lost = false;
  x = y = heading = integral = derivative = elapsed = 0;
  history.length = 0;
  error = previous = sample();
  if (run) run.textContent = "Start";
  sync();
  paint();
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
run.onclick = () => {
  if (lost) reset();
  running = !running;
  run.textContent = running ? "Pause" : "Start";
  sync();
};
window.addEventListener("portfolio:simulation", ({ detail }) => {
  visible = detail.visible;
  sync();
});
document.addEventListener("visibilitychange", sync);
reset();
new ResizeObserver(paint).observe(canvas);
window.addEventListener("portfolio:simulation", colors);
colors();
