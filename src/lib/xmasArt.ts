const INK = "#3a1320";

export const DEFS = `<defs>
<linearGradient id="xm-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d5e"/><stop offset="1" stop-color="#a80f2d"/></linearGradient>
<linearGradient id="xm-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a3"/><stop offset="1" stop-color="#d29a2c"/></linearGradient>
<linearGradient id="xm-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa66d"/><stop offset="1" stop-color="#0f4a34"/></linearGradient>
<linearGradient id="xm-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9764a"/><stop offset="1" stop-color="#7a4527"/></linearGradient>
<linearGradient id="xm-sack" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b98652"/><stop offset="1" stop-color="#6f4626"/></linearGradient>
<radialGradient id="xm-snowball" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#eaf2fc"/><stop offset="1" stop-color="#b4c8e4"/></radialGradient>
</defs>`;

export const hat = (inline = false) => `<svg viewBox="0 0 72 60" width="100%" height="100%" overflow="visible"${inline ? ` xmlns="http://www.w3.org/2000/svg"` : ""}>${inline ? DEFS : ""}
<path d="M10 45C12 24 24 6 41 5c13-1 22 8 25 19 1 5 1 9 0 13l-7 1c0-7-3-13-8-15 1 9 3 16 7 23Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M19 40c2-14 11-26 23-28" fill="none" stroke="#ff9aa6" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
<path d="M51 22c4-3 9-3 13 0" fill="none" stroke="#7d0a20" stroke-width="2" stroke-linecap="round" opacity=".6"/>
<path d="M9 43c4-4 9-1 12-3s9-4 13-1 9-2 13 0 9-2 12 2 5 9 1 11-6-1-9 2-9 1-13 1-9 3-13 0-9 2-12-1-9-1-9-5 1-4 5-6Z" fill="url(#xm-snowball)" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M62 30c5-1 9 3 8 8s-6 8-10 5-4-12 2-13Z" fill="url(#xm-snowball)" stroke="${INK}" stroke-width="1.6"/>
</svg>`;

const reindeer = (x: number, y: number, nose: boolean, delay: number) => `<g transform="translate(${x} ${y})"><g class="xm-deer" style="animation-delay:${delay}s">
<g stroke="#5e331c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M24 46 15 58 4 60"/><path d="M58 45l12 9 12-3"/>
</g>
<g stroke="url(#xm-fur)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M29 48l-7 14-11 5"/><path d="M52 47l11 12 1 11"/>
</g>
<path d="M17 36c-7-2-10-8-7-12 4 1 8 4 10 7Z" fill="#f4e6d2"/>
<path d="M16 38c2-9 13-12 25-10 7 1 12 0 16-6l8-13c3-4 9-4 12-1l9 8c3 3 1 8-4 8l-8-1-6 14c-4 10-12 15-23 15H32c-12 0-18-5-16-14Z" fill="url(#xm-fur)" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M30 49c10 3 22 0 28-9-2 9-9 14-20 13-4 0-7-2-8-4Z" fill="#e8c9a4" opacity=".65"/>
<path d="M66 8c-6-1-10-5-9-9 5 0 10 3 11 7Z" fill="#8c5130" stroke="${INK}" stroke-width="1.2"/>
<g fill="none" stroke="#e7cf9f" stroke-width="3" stroke-linecap="round">
<path d="M68 7C66-2 61-8 53-11M64-3l1-11M59-8l-9 1"/><path d="M73 7c3-8 9-12 17-13M79-1l-1-11M84-4l8 3"/>
</g>
<circle cx="74" cy="12" r="2.2" fill="#1d0c10"/><circle cx="74.7" cy="11.3" r=".7" fill="#fff"/>
${nose ? `<circle cx="85" cy="16" r="9" fill="#ff3b4e" opacity=".3"/><circle cx="85" cy="16" r="4.2" fill="#ff3b4e"/><circle cx="83.8" cy="14.6" r="1.2" fill="#fff"/>` : `<circle cx="84" cy="16" r="3" fill="#2b1218"/>`}
<path d="M57 22c5 6 11 8 17 7" fill="none" stroke="url(#xm-red)" stroke-width="5" stroke-linecap="round"/>
<circle cx="68" cy="29" r="3.2" fill="url(#xm-gold)"/>
</g></g>`;

export const sleigh = () => `<svg viewBox="0 -24 420 140" width="420" height="140" overflow="visible">
<path d="M115 61C148 82 212 78 254 61S330 70 369 53" fill="none" stroke="url(#xm-gold)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M46 40C26 40 20 20 34 8c10-9 30-6 36 6l8 30Z" fill="url(#xm-sack)" stroke="${INK}" stroke-width="1.6"/>
<path d="M36 9c-2-8 6-10 9-5 4-6 13-3 9 4" fill="url(#xm-sack)" stroke="${INK}" stroke-width="1.4"/>
<rect x="56" y="2" width="16" height="16" rx="2" fill="#2f8f5b" stroke="${INK}" stroke-width="1.4" transform="rotate(14 64 10)"/>
<path d="M63 3l-4 15M57 9l15 4" stroke="url(#xm-gold)" stroke-width="2.4"/>
<path d="M72 60c-2-22 6-34 20-34s22 13 21 34Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.6"/>
<path d="M96 40c8 2 14 10 17 18" fill="none" stroke="url(#xm-red)" stroke-width="10" stroke-linecap="round"/>
<circle cx="115" cy="61" r="6" fill="#2b5c43" stroke="${INK}" stroke-width="1.4"/>
<circle cx="95" cy="20" r="12" fill="#f4c7a5" stroke="${INK}" stroke-width="1.4"/>
<path d="M82 22c0 10 4 18 13 19s15-7 14-18c-3 5-8 4-13 2-5 3-11 2-14-3Z" fill="url(#xm-snowball)" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="99" cy="17" r="1.6" fill="#1d0c10"/><circle cx="106" cy="21" r="3" fill="#ef8f86"/>
<path d="M82 14C83 2 92-6 103-3c7 2 8 8 8 12l-5 1c0-4-2-6-4-7l5 10Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
<rect x="80" y="11" width="31" height="7" rx="3.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
<circle cx="111" cy="10" r="4.5" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
<path d="M36 34c2 18 14 24 34 24h34c10 0 16-8 15-20 0-8 6-14 13-12 9 3 8 16 0 17 4-6 1-10-2-8s-3 8-3 14c-1 20-14 32-34 32H66c-22 0-33-18-30-47Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M40 42c4 14 15 22 32 22h32c9 0 15-4 19-12" fill="none" stroke="url(#xm-gold)" stroke-width="3.2" stroke-linecap="round"/>
<path d="M60 80v18M102 80v18" stroke="#b98b2f" stroke-width="5" stroke-linecap="round"/>
<path d="M30 98h96c14 0 22-10 18-18s-15-3-10 3" fill="none" stroke="url(#xm-gold)" stroke-width="5" stroke-linecap="round"/>
${reindeer(188, 34, false, -0.3)}${reindeer(302, 26, true, 0)}
</svg>`;

const BULBS = ["#ff4d5e", "#ffd23f", "#4ea8ff", "#ff8fd0"];

export const pine = (x: number, height: number, lights: boolean) => {
  const tier = (top: number, half: number, base: number) => {
    const step = (half * 2) / 4;
    let edge = "";
    for (let i = 0; i < 4; i++) {
      const to = 60 + half - step * (i + 1);
      edge += ` Q${to + step / 2} ${base + 9} ${to} ${base}`;
    }
    return `<path d="M60 ${top}C${60 + half * 0.25} ${top + (base - top) * 0.45} ${60 + half * 0.6} ${base - 8} ${60 + half} ${base}${edge}C${60 - half * 0.6} ${base - 8} ${60 - half * 0.25} ${top + (base - top) * 0.45} 60 ${top}Z" fill="url(#xm-leaf)" stroke="#0a3123" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M60 ${top}c${half * 0.12} ${(base - top) * 0.22} ${half * 0.28} ${(base - top) * 0.38} ${half * 0.44} ${(base - top) * 0.5}-${half * 0.16} 2-${half * 0.2}-5-${half * 0.34}-3s-${half * 0.1} 9-${half * 0.24} 7-${half * 0.12}-8-${half * 0.24}-6-${half * 0.18} 7-${half * 0.06} 2C${60 - half * 0.28} ${top + (base - top) * 0.34} ${60 - half * 0.12} ${top + (base - top) * 0.2} 60 ${top}Z" fill="url(#xm-snowball)"/>
${[-1, 1].map((side) => `<path d="M${60 + side * half} ${base}q${-side * 6}-7 ${-side * 15}-8 ${-side * 1} 5 ${side * 3} 6t${side * 12} 2Z" fill="url(#xm-snowball)"/>`).join("")}`;
  };
  let extra = "";
  if (lights) {
    extra += `<path d="M40 62q18 12 37 2M30 94q28 18 58 4M22 124q38 20 76 2" fill="none" stroke="url(#xm-gold)" stroke-width="2.2" stroke-linecap="round"/>`;
    [[46, 66], [63, 71], [74, 62], [40, 99], [58, 106], [78, 101], [34, 130], [54, 137], [72, 136], [89, 128]].forEach(([cx, cy], n) => {
      extra += `<g class="xm-tree-light" style="animation-delay:-${(n * 0.29).toFixed(2)}s"><circle cx="${cx}" cy="${cy}" r="7" fill="${BULBS[n % 4]}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="3.6" fill="${BULBS[n % 4]}"/><circle cx="${cx - 1.2}" cy="${cy - 1.2}" r="1" fill="#fff"/></g>`;
    });
    extra += `<circle cx="60" cy="14" r="15" fill="#ffd23f" opacity=".22" class="xm-tree-light"/><path d="M60 0l4 9 10 1-7.500 7 2.500 10-9-5-9 5 2.500-10-7.500-7 10-1Z" fill="url(#xm-gold)" stroke="#8a5f12" stroke-width="1.3" stroke-linejoin="round"/>`;
  }
  return `<svg width="${height * 0.75}" height="${height}" viewBox="0 0 120 160" overflow="visible" style="left:${x}%;bottom:10px"><ellipse cx="60" cy="158" rx="52" ry="7" fill="#dbe8f8"/><path d="M52 136h16l2 22H50Z" fill="url(#xm-fur)" stroke="#3f2414" stroke-width="1.6"/>${tier(72, 56, 142)}${tier(44, 45, 110)}${tier(16, 32, 76)}${extra}</svg>`;
};

export const snowman = () => `<svg width="96" height="124" viewBox="0 0 96 124" overflow="visible" style="right:18%;bottom:10px">
<ellipse cx="48" cy="120" rx="40" ry="6" fill="#dbe8f8"/>
<path d="M22 72 4 58m7 6L3 66m8-2 1-10M74 72l18-18m-7 7 9 1m-9-1-1-10" fill="none" stroke="#6b4428" stroke-width="3" stroke-linecap="round"/>
<circle cx="48" cy="92" r="30" fill="url(#xm-snowball)" stroke="#8ea6c8" stroke-width="1.6"/>
<circle cx="48" cy="50" r="21" fill="url(#xm-snowball)" stroke="#8ea6c8" stroke-width="1.6"/>
<circle cx="48" cy="81" r="3" fill="#2a2f3a"/><circle cx="48" cy="93" r="3" fill="#2a2f3a"/><circle cx="48" cy="105" r="3" fill="#2a2f3a"/>
<path d="M27 63c12 9 30 9 42 0l3 10c-14 11-34 11-48 0Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M62 74l11 22-11 4-8-22Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M36 68l2 8M46 70v9M63 82l8-3M66 89l8-3" stroke="#fff" stroke-width="2" opacity=".55"/>
<ellipse cx="40" cy="45" rx="2.800" ry="3.400" fill="#1d2430"/><ellipse cx="55" cy="45" rx="2.800" ry="3.400" fill="#1d2430"/>
<circle cx="34" cy="54" r="3.500" fill="#ff9aa6" opacity=".6"/><circle cx="62" cy="54" r="3.500" fill="#ff9aa6" opacity=".6"/>
<path d="M46 50c10-1 20 3 26 6-9 1-18 1-26-1Z" fill="#ff8a2a" stroke="#a84d0d" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M39 60q9 6 17 0" fill="none" stroke="#2a2f3a" stroke-width="2" stroke-linecap="round"/>
<g transform="rotate(-9 48 30)"><rect x="33" y="5" width="30" height="27" rx="4" fill="#232a3a" stroke="#10141f" stroke-width="1.5"/><rect x="33" y="22" width="30" height="7" fill="url(#xm-red)"/><rect x="22" y="29" width="52" height="7" rx="3.500" fill="#2d364a" stroke="#10141f" stroke-width="1.5"/></g>
</svg>`;

export const gift = () => `<svg width="64" height="64" viewBox="0 0 64 64" overflow="visible">
<ellipse cx="32" cy="61" rx="28" ry="4" fill="#000" opacity=".18"/>
<path d="M9 30h46v27a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4Z" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.6"/>
<path d="M27 30h10v31H27Z" fill="url(#xm-gold)"/>
<rect x="5" y="20" width="54" height="13" rx="4" fill="url(#xm-red)" stroke="${INK}" stroke-width="1.6"/>
<path d="M27 20h10v13H27Z" fill="url(#xm-gold)"/><path d="M9 35h46" stroke="#000" stroke-width="3" opacity=".18"/>
<path d="M31 20C24 3 8 4 11 13c2 7 13 8 20 7ZM33 20C40 3 56 4 53 13c-2 7-13 8-20 7Z" fill="url(#xm-gold)" stroke="#8a5f12" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M27 17c-3-5-9-8-11-5M37 17c3-5 9-8 11-5" fill="none" stroke="#8a5f12" stroke-width="1.6" stroke-linecap="round"/>
<rect x="27" y="15" width="10" height="9" rx="3.500" fill="url(#xm-gold)" stroke="#8a5f12" stroke-width="1.5"/>
</svg>`;

export const ornament = (color: string) => `<svg width="48" height="94" viewBox="0 0 48 94" overflow="visible">
<path d="M24 0v36" stroke="url(#xm-gold)" stroke-width="1.6"/>
<circle cx="24" cy="39" r="4" fill="none" stroke="url(#xm-gold)" stroke-width="2"/>
<circle cx="24" cy="68" r="22" fill="${color}"/>
<path d="M46 68a22 22 0 0 1-42 9c12 11 34 8 39-20 2 3 3 7 3 11Z" fill="#000" opacity=".22"/>
<path d="M3 63c7 5 14-4 21 0s14 8 21 1M5 76c6 4 13-2 19 1s13 4 19-1" fill="none" stroke="url(#xm-gold)" stroke-width="2.600" stroke-linecap="round"/>
<ellipse cx="15" cy="58" rx="4.500" ry="7.500" fill="#fff" opacity=".55" transform="rotate(35 15 58)"/>
<path d="M17 43h14v8q-7 3-14 0Z" fill="url(#xm-gold)" stroke="#8a5f12" stroke-width="1.2"/>
</svg>`;

export const snowcap = () => `<svg viewBox="0 0 400 30" preserveAspectRatio="none">
<path d="M1 18C0 6 9 4 22 4C60 0 96 6 140 3S232 1 262 4s72-3 112 0c16 0 26 3 25 13-1 7-9 8-14 4-6-4-12-4-17 1-4 5-4 7-11 7s-7-6-11-9c-8-6-20-4-30-1s-19 3-27-1-19-3-24 3-4 9-12 9-7-8-14-11-16 0-27 0-17-5-30-3-14 11-23 11-8-9-17-11-19 2-31 1-22-5-30 0-6 13-15 13-7-10-14-12S16 25 9 24 1 23 1 18Z" fill="#f6faff"/>
<path d="M12 12c30-5 70 0 104-3M160 9c36-3 60 3 94 1M292 9c28-2 52 2 86 0" fill="none" stroke="#c6d8f0" stroke-width="2.500" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
</svg>`;

export const hills = () => `<svg class="xm-hills" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 60C150 14 310 28 470 56s280 34 440-4 200-28 290-6v44H0Z" fill="#8fadd4" opacity=".45"/>
<path d="M0 74C190 40 340 58 520 74s330-22 480-6 140 8 200-2v24H0Z" fill="#dbe8f8"/>
<path d="M0 84C220 66 420 82 640 84s360-18 560-6v12H0Z" fill="#f8fbff"/>
</svg>`;

export const tree = () => `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 4c2 3 4 5 6 6h-2c2 3 4 4 6 5h-4c1 2 2 3 3 4-6 2-12 2-18 0 1-1 2-2 3-4H2c2-1 4-2 6-5H6c2-1 4-3 6-6Z" fill="#2f9a63"/><path d="M11 20h2v3h-2Z" fill="#7a4527"/><path d="m12 0 1.200 2.600 2.800.3-2 1.9.600 2.800L12 6.200 9.400 7.600l.600-2.800-2-1.900 2.800-.3Z" fill="#ffd23f"/><circle cx="9.500" cy="15" r="1.300" fill="#ff4d5e"/><circle cx="14.500" cy="12" r="1.300" fill="#ffd23f"/><circle cx="14" cy="17.500" r="1.300" fill="#4ea8ff"/></svg>`;
