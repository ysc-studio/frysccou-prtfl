export function getSeason(now = new Date()) {
  const month = now.getMonth();
  const day = now.getDate();
  const inSeason = (month === 11 && day >= 26) || (month === 0 && day <= 7);
  const year = month === 11 ? now.getFullYear() + 1 : now.getFullYear();
  return { inSeason, year, midnight: new Date(year, 0, 1) };
}
