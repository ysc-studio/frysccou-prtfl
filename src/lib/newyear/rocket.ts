import { isMoving, isOn } from "./state";

export function scheduleRocket(el: HTMLElement) {
  const fly = () => {
    if (!isOn() || !isMoving() || document.hidden) return;
    el.classList.remove("is-flying");
    void el.offsetWidth;
    el.classList.add("is-flying");
  };
  el.addEventListener("animationend", (event) => {
    if (event.target === el) el.classList.remove("is-flying");
  });
  setTimeout(fly, 3500);
  setInterval(fly, 45000);
}
