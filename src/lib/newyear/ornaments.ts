import { balloon } from "./art/balloon";
import { streamers } from "./art/streamers";
import { anchor, decoration } from "./dom";
import { COLORS } from "./palette";

export function decorate() {
  document.querySelectorAll<HTMLElement>(".sw-card, .sw-next, #contact > div, .ny-capped").forEach((card) => {
    anchor(card);
    const el = decoration("ny-streamers", streamers());
    if (getComputedStyle(card).overflow === "hidden") el.style.top = "2px";
    card.appendChild(el);
  });

  document.querySelectorAll<HTMLElement>("main h2").forEach((heading, i) => {
    if (heading.closest("#contact")) return;
    anchor(heading);
    const el = decoration("ny-balloons", balloon(COLORS[i % COLORS.length]) + balloon(COLORS[(i + 2) % COLORS.length]), "span");
    el.style.animationDelay = `${-i * 1.3}s`;
    heading.appendChild(el);
  });
}
