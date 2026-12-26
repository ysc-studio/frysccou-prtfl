import { bilingual } from "./dom";

export function startCountdown(el: HTMLElement, midnight: Date, year: number, onMidnight: () => void) {
  let counting = Date.now() < midnight.getTime();
  const two = (n: number) => String(n).padStart(2, "0");
  el.innerHTML = bilingual("", "");
  const [en, es] = Array.from(el.children) as HTMLElement[];

  const tick = () => {
    const left = midnight.getTime() - Date.now();
    if (left <= 0) {
      en.textContent = `Happy ${year}!`;
      es.textContent = `¡Feliz ${year}!`;
      if (counting) onMidnight();
      counting = false;
      return;
    }
    const total = Math.floor(left / 1000);
    const days = Math.floor(total / 86400);
    const clock = `${two(Math.floor(total / 3600) % 24)}:${two(Math.floor(total / 60) % 60)}:${two(total % 60)}`;
    const time = days ? `${days}d ${clock}` : clock;
    en.textContent = `${time} to ${year}`;
    es.textContent = `faltan ${time} para ${year}`;
    setTimeout(tick, 1000 - (Date.now() % 1000));
  };
  tick();
}
