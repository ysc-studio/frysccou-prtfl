import { COLORS } from "../palette";

export const streamers = () => {
  let pieces = "";
  for (let x = 8, i = 0; x < 400; x += 26, i++) {
    const color = COLORS[i % COLORS.length];
    const y = 8 + ((i * 7) % 9);
    pieces +=
      i % 3 === 0
        ? `<path d="M${x} ${y} q6 -7 11 0 t11 0" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`
        : i % 3 === 1
          ? `<rect x="${x}" y="${y - 3}" width="7" height="4" rx="1" fill="${color}" transform="rotate(${(i * 37) % 80 - 40} ${x + 3} ${y - 1})"/>`
          : `<circle cx="${x + 4}" cy="${y}" r="2.6" fill="${color}"/>`;
  }
  return `<svg viewBox="0 0 400 24" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">${pieces}</svg>`;
};
