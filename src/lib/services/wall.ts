export function initWall(button: HTMLButtonElement) {
  button.addEventListener("click", () => {
    const paused = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(paused));
    button.closest(".sv")?.classList.toggle("is-paused", paused);
  });
}
