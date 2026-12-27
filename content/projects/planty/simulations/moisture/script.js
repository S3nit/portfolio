const get = (id) => document.getElementById(id);
function update() {
  const start = get("start").valueAsNumber;
  const rate = get("rate").valueAsNumber;
  const threshold = get("threshold").valueAsNumber;
  const hours = Math.max(0, (start - threshold) / rate);
  const horizon = Math.max(24, Math.ceil((hours * 1.2) / 24) * 24);
  const y = (reading) => 92 - reading * 0.078;
  const x = (t) => 32 + (298 * t) / horizon;
  const last = Math.min(horizon, start / rate);
  const line =
    "M32 " + y(start) + " L" + x(last) + " " + y(start - last * rate);
  get("line").setAttribute("d", line);
  get("area").setAttribute("d", line + " V92 H32 Z");
  get("limit").setAttribute("d", "M32 " + y(threshold) + " H330");
  get("dot").setAttribute("cx", x(hours));
  get("dot").setAttribute("cy", y(Math.min(start, threshold)));
  get("end").textContent = horizon + " h";
  get("time").textContent = hours ? +hours.toFixed(1) + " hours" : "Reached";
  for (const input of document.querySelectorAll("input")) {
    input.previousElementSibling.value =
      input.value + (input.id === "rate" ? " units/h" : "");
  }
}
document.addEventListener("input", update);
update();
