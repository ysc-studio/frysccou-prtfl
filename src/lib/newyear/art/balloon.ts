export const balloon = (color: string) => `<svg width="34" height="92" viewBox="0 0 34 92" overflow="visible">
<path d="M17 46 C11 58 23 66 17 78 C13 84 17 88 16 92" fill="none" stroke="currentColor" stroke-width="1" opacity=".5"/>
<path d="M17 2 C27 2 33 10 33 20 C33 32 23 41 17 42 C11 41 1 32 1 20 C1 10 7 2 17 2Z" fill="${color}"/>
<path d="M17 2 C27 2 33 10 33 20 C33 32 23 41 17 42 C11 41 1 32 1 20 C1 10 7 2 17 2Z" fill="url(#ny-shine)"/>
<path d="M17 41 L13.5 47 L20.5 47 Z" fill="${color}"/>
</svg>`;
