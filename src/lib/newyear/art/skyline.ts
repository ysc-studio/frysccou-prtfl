const BUILDINGS = [42, 66, 34, 88, 52, 70, 30, 96, 48, 62, 38, 80, 56, 44, 74, 36, 90, 50, 64, 32];

export const skyline = () => {
  let back = "";
  let front = "";
  let windows = "";
  BUILDINGS.forEach((height, i) => {
    const x = i * 60;
    back += `<rect x="${x + 28}" y="${110 - BUILDINGS[(i + 7) % BUILDINGS.length] - 8}" width="44" height="${BUILDINGS[(i + 7) % BUILDINGS.length] + 8}"/>`;
    front += `<rect x="${x}" y="${120 - height}" width="50" height="${height}" rx="2"/>`;
    for (let row = 0; row < Math.floor(height / 18); row++) {
      for (let col = 0; col < 3; col++) {
        if ((i + row * 2 + col * 3) % 4 === 0) continue;
        windows += `<rect class="ny-window" x="${x + 9 + col * 13}" y="${128 - height + row * 16}" width="6" height="7" rx="1" style="animation-delay:-${((i + row + col) % 7) * 0.6}s"/>`;
      }
    }
  });
  return `<svg class="ny-skyline" viewBox="0 0 1200 120" preserveAspectRatio="none"><g fill="#3b3470" opacity=".55">${back}</g><g fill="#1d1842">${front}</g><g fill="#ffd166">${windows}</g></svg>`;
};
