import type { Lang } from "../../data/services/types";

const root = () => document.documentElement;

export const currentLang = (): Lang => (root().getAttribute("data-lang") === "es" ? "es" : "en");

export function onLang(apply: (lang: Lang) => void) {
  new MutationObserver(() => apply(currentLang())).observe(root(), { attributes: true, attributeFilter: ["data-lang"] });
  apply(currentLang());
}

export function bindLangSwitch() {
  document.querySelectorAll<HTMLButtonElement>(".lang-switch [data-lang-btn]").forEach((button) => {
    button.addEventListener("click", () => {
      const next: Lang = button.dataset.langBtn === "es" ? "es" : "en";
      root().setAttribute("data-lang", next);
      root().lang = next;
      try {
        localStorage.setItem("ysc-lang", next);
      } catch {}
    });
  });
}
