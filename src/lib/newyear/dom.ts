export const bilingual = (en: string, es: string) => `<span data-en="">${en}</span><span data-es="">${es}</span>`;

export function decoration(className: string, html: string, tag = "div") {
  const el = document.createElement(tag);
  el.className = className;
  el.dataset.nyDeco = "";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = html;
  return el;
}

export function anchor(el: HTMLElement) {
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
}
