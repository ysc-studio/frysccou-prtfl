import { hat } from "./art/hat";
import { anchor, decoration } from "./dom";

type Placed = { el: HTMLElement; target: HTMLElement; box: HTMLElement; size: number; dx: number; dy: number; tilt: number };

export function wearHats() {
  const placed: Placed[] = [];
  const crown = (selector: string, size: number, dx: number, dy: number, tilt: number, lift = 1) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((target) => {
      let box = target.parentElement;
      for (let i = 1; i < lift && box; i++) box = box.parentElement;
      if (!box) return;
      anchor(box);
      const el = decoration("ny-hat", hat());
      box.appendChild(el);
      placed.push({ el, target, box, size, dx, dy, tilt });
    });
  };
  crown('header img[src^="/YSC/"], .sg-brand img, .lz-head img[src^="/YSC/"]', 0.56, -0.04, -0.22, -24);
  crown('img[alt="Francisco Espindola"]', 0.46, 0, -0.34, -24, 2);
  crown(".sw-logo", 0.56, -0.12, -0.42, -26);

  return () =>
    placed.forEach(({ el, target, box, size, dx, dy, tilt }) => {
      const a = target.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const base = Math.min(a.height, a.width);
      const w = base * size;
      el.style.cssText = `width:${w}px;height:${w * 1.2}px;left:${a.left - b.left + base * dx}px;top:${a.top - b.top + base * dy}px;rotate:${tilt}deg`;
    });
}
