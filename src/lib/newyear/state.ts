const KEY = "ysc-newyear";
const root = () => document.documentElement;

const stored = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const isOn = () => root().dataset.ny === "on";

export const isMoving = () =>
  root().dataset.motion ? root().dataset.motion !== "off" : !matchMedia("(prefers-reduced-motion: reduce)").matches;

export const restore = () => {
  root().dataset.ny = stored() === "off" ? "off" : "on";
};

export const toggle = () => {
  root().dataset.ny = isOn() ? "off" : "on";
  try {
    localStorage.setItem(KEY, root().dataset.ny!);
  } catch {}
};
