import type { APIRoute } from "astro";

const PRODUCT_URL = "https://www.roblox.com/catalog/73653895135890/Black-Y2K-Manga-Cap";

export const prerender = false;

export const ALL: APIRoute = ({ redirect }) => redirect(PRODUCT_URL, 302);
