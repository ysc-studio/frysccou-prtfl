import { skyline } from "./art/skyline";
import { toastArt } from "./art/toast";
import { bilingual, decoration } from "./dom";

export function buildScene(year: number, onToast: (x: number, y: number) => void) {
  const footer = document.querySelector<HTMLElement>("footer");
  if (!footer?.parentElement) return;

  const scene = decoration("ny-scene", `<p class="ny-year">${year}</p><p class="ny-wish">${bilingual(`Happy New Year`, `Feliz Año Nuevo`)}</p>${skyline()}`);
  scene.removeAttribute("aria-hidden");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "ny-cheers";
  button.setAttribute("aria-label", "Make a toast / Brindar");
  button.innerHTML = toastArt();
  button.addEventListener("click", () => {
    const rect = button.getBoundingClientRect();
    onToast(rect.left + rect.width / 2, rect.top);
  });
  scene.appendChild(button);
  footer.parentElement.insertBefore(scene, footer);
}
