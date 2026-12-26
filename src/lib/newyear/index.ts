import { rocket } from "./art/rocket";
import { startCountdown } from "./countdown";
import { createFireworks } from "./fireworks";
import { wearHats } from "./hats";
import { hangLights } from "./lights";
import { decorate } from "./ornaments";
import { scheduleRocket } from "./rocket";
import { buildScene } from "./scene";
import { getSeason } from "./season";
import { isOn, restore, toggle } from "./state";

export function initNewYear() {
  const { inSeason, year, midnight } = getSeason();
  const host = document.querySelector<HTMLElement>("[data-ny]:not(html)");
  if (!inSeason || !host) return;
  restore();

  const find = <T extends HTMLElement>(name: string) => host.querySelector<T>(`[data-ny-${name}]`)!;
  const fireworks = createFireworks(find<HTMLCanvasElement>("canvas"));
  const card = find("card");
  const button = find<HTMLButtonElement>("toggle");
  let timer: ReturnType<typeof setTimeout>;

  const greet = () => {
    card.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => (card.hidden = true), 7000);
  };
  card.addEventListener("click", () => (card.hidden = true));
  host.querySelectorAll("[data-ny-year]").forEach((el) => (el.textContent = String(year)));

  const lights = hangLights();
  const hats = wearHats();
  decorate();
  buildScene(year, (x, y) => {
    fireworks.burst(x, y, 80);
    fireworks.show(5);
    greet();
  });

  const plane = find("rocket");
  plane.querySelector("[data-ny-ship]")!.innerHTML = rocket();
  scheduleRocket(plane);

  startCountdown(find("count"), midnight, year, () => {
    if (!isOn()) return;
    fireworks.show(18);
    greet();
  });
  find("hud").hidden = false;

  const place = () => {
    lights();
    requestAnimationFrame(hats);
  };

  button.setAttribute("aria-pressed", String(isOn()));
  button.addEventListener("click", () => {
    toggle();
    button.setAttribute("aria-pressed", String(isOn()));
    place();
  });

  window.addEventListener("pointerdown", (event) => isOn() && fireworks.burst(event.clientX, event.clientY, 14), { passive: true });

  let resizing: ReturnType<typeof setTimeout>;
  window.addEventListener("resize", () => {
    clearTimeout(resizing);
    resizing = setTimeout(() => {
      fireworks.resize();
      place();
    }, 200);
  });
  window.addEventListener("load", place);
  place();
  setTimeout(hats, 1200);
}
