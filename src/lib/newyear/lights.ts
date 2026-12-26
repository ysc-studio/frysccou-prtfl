import { GOLD } from "./palette";
import { decoration } from "./dom";

export function hangLights() {
  const header = document.querySelector<HTMLElement>("header, .lz-head");
  const el = decoration(header ? "ny-lights" : "ny-lights is-fixed", "");
  (header ?? document.body).appendChild(el);

  return () => {
    const width = el.clientWidth || window.innerWidth;
    const span = 130;
    let wire = "M0 2";
    let bulbs = "";
    for (let x = 0, n = 0; x < width; x += span) {
      wire += ` Q${x + span / 2} 20 ${x + span} 2`;
      [0.2, 0.4, 0.6, 0.8].forEach((t) => {
        const bx = x + span * t;
        const by = 2 + 36 * t * (1 - t);
        const color = GOLD[n % GOLD.length];
        const delay = -((n * 0.29) % 1.8).toFixed(2);
        bulbs += `<circle class="ny-halo" cx="${bx}" cy="${by + 6}" r="7" fill="${color}" style="animation-delay:${delay}s"/><circle class="ny-bulb" cx="${bx}" cy="${by + 6}" r="3" fill="${color}" style="animation-delay:${delay}s"/><path d="M${bx} ${by}v3" stroke="#b98a2e" stroke-width="2"/>`;
        n++;
      });
    }
    el.innerHTML = `<svg width="${width}" height="30"><path d="${wire}" fill="none" stroke="#b98a2e" stroke-width="1.4" opacity=".8"/>${bulbs}</svg>`;
  };
}
