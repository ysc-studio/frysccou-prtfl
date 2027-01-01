# 🚀 Francisco Espindola — Full Stack Engineer & Independent Software Developer

[![Astro](https://img.shields.io/badge/Astro-5.0+-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Deployment: Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel&logoColor=white)](https://vercel.com/)

> **"I believe the web deserves craftsmanship, not just code. That's why I don't just develop — I engineer every detail, from interface design to system architecture."**

Live at [ysc.com.ar](https://ysc.com.ar). My personal site: portfolio and resume, my own software, a services landing page for businesses, and two small PDF tools, all bilingual (EN/ES).

---

## 🗺️ Navigation / Navegación

- [English Version](#english-readme)
- [Versión en Español](#version-espanol)

---

<a name="english-readme"></a>

## 🇬🇧 English Version

### 🛠️ Tech Stack

- **Core Engine:** [Astro 5](https://astro.build/) with `output: "server"` (SSR) and the [Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/), including its built-in image service.
- **Frontend Logic:** [React 19](https://react.dev/) for the PDF editor and signer; small TypeScript scripts for everything else.
- **Language:** [TypeScript](https://www.typescriptlang.org/) across components and utilities.
- **PDF Engine:** [pdf-lib](https://pdf-lib.js.org/) and [pdfjs-dist](https://mozilla.github.io/pdf.js/) power the in-browser PDF tools (no server-side processing).
- **Visuals:** [Lucide](https://lucide.dev/) (`lucide-astro` and `lucide-react`) for icons.
- **Analytics:** [Vercel Analytics](https://vercel.com/analytics) and [Speed Insights](https://vercel.com/docs/speed-insights).
- **Runtime:** [Bun](https://bun.sh/) as package manager and dev runtime.

### ✨ What's on the site

- **💎 Portfolio home (`/`):** featured projects in a card grid (Laizy, TikLiveTTS, Tokenit, ZatoBox, ConSentido Cognitivo), my software, side builds and landing pages, experience, skills, a live Buenos Aires clock and contact by WhatsApp or email.
- **📦 Software:** downloads for my own apps, starting with [Lila](https://github.com/ysc-studio/Lila/releases), a video/music downloader and image compressor for Windows.
- **🛍️ Services (`/services`):** a landing page for businesses that need a website or custom software. It has its own look and no portfolio navigation.
- **📄 Resume (`/resume`):** full experience, education and skills.
- **📂 Case studies (`/work/*`):** write-ups for Laizy, TikLiveTTS, Tokenit, ZatoBox and ConSentido Cognitivo.
- **✍️ Sign PDF (`/sign`):** draw or type a signature, add text and dates, place them on the page and export, all client-side.
- **📎 Edit PDF (`/edit-pdf`):** reorder, rotate, merge, split and insert image pages into a PDF, entirely in the browser.
- **🎮 Laizy (`/laizy`):** a standalone landing page for a game I built, plus `/laizy/play`, which proxies into the game's Cloudflare Worker.
- **🧢 `/cap`:** a short link that redirects (302) to my cap in the Roblox catalog.

### 🎨 Across the site

- **Bilingual (EN/ES):** pages ship both languages at once and a small script toggles them without reloading. `?lang=es` opens a page in Spanish.
- **Themes:** dark and light modes with six colour palettes on the portfolio, plus a motion toggle.
- **Image protection:** dragging and right-clicking on images and videos is blocked. It deters casual saving, it is not DRM.

### 🗂️ Project structure

```text
src/
├── assets/       images used by the pages
├── components/   shared .astro components, plus services/, sign/ and editpdf/
├── data/         content for the services landing
├── layouts/      base layouts
├── lib/          client-side logic
├── pages/        one file per route
└── styles/       global and per-product styles
```

### 🚀 Development Workflow

1. **Clone & Enter:**

   ```bash
   git clone https://github.com/ysc-studio/frysccou-prtfl.git
   cd frysccou-prtfl
   ```

2. **Setup Dependencies:**
   _Note: This project is optimized for [Bun](https://bun.sh/)._

   ```bash
   bun install
   ```

3. **Ignite Development:**

   ```bash
   bun dev
   ```

4. **Production Build:**
   ```bash
   bun run build
   ```

---

<a name="version-espanol"></a>

## 🇪🇸 Versión en Español

### 🛠️ Stack Tecnológico

- **Motor Principal:** [Astro 5](https://astro.build/) con `output: "server"` (SSR) y el [adapter de Vercel](https://docs.astro.build/en/guides/integrations-guide/vercel/), incluyendo su servicio de imágenes integrado.
- **Lógica Frontend:** [React 19](https://react.dev/) para las partes interactivas — el editor y el firmador de PDF.
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) en componentes y utilidades.
- **Motor de PDF:** [pdf-lib](https://pdf-lib.js.org/) y [pdfjs-dist](https://mozilla.github.io/pdf.js/) impulsan las herramientas de PDF, todo desde el navegador (sin procesamiento en el servidor).
- **Iconografía:** [Lucide](https://lucide.dev/) (`lucide-astro` y `lucide-react`).
- **Analítica:** [Vercel Analytics](https://vercel.com/analytics) y [Speed Insights](https://vercel.com/docs/speed-insights).
- **Runtime:** [Bun](https://bun.sh/) como gestor de paquetes y entorno de desarrollo.

### ✨ Qué tiene el sitio

- **💎 Home del portfolio (`/`):** proyectos destacados en una grilla de tarjetas (Laizy, TikLiveTTS, Tokenit, ZatoBox, ConSentido Cognitivo), mi software, otros proyectos y landings, trayectoria, habilidades, un reloj en vivo de Buenos Aires y contacto por WhatsApp o email.
- **📦 Software:** descargas de mis propias apps, empezando por [Lila](https://github.com/ysc-studio/Lila/releases), un descargador de video/música y compresor de imágenes para Windows.
- **🛍️ Servicios (`/services`):** landing para negocios que necesitan una web o software a medida. Tiene su propia estética y no lleva la navegación del portfolio.
- **📄 Currículum (`/resume`):** experiencia, educación y habilidades completas.
- **📂 Case studies (`/work/*`):** artículos sobre Laizy, TikLiveTTS, Tokenit, ZatoBox y ConSentido Cognitivo.
- **✍️ Firmar PDF (`/sign`):** dibujá o escribí tu firma, agregá textos y fechas, ubicalos en la página y exportá, todo del lado del cliente.
- **📎 Editar PDF (`/edit-pdf`):** reordená, rotá, combiná, dividí e insertá páginas de imagen en un PDF, directo en el navegador.
- **🎮 Laizy (`/laizy`):** landing independiente de un juego que desarrollé, más `/laizy/play`, que proxea hacia el Cloudflare Worker del juego.
- **🧢 `/cap`:** link corto que redirige (302) a mi gorra en el catálogo de Roblox.

### 🎨 En todo el sitio

- **Bilingüe (EN/ES):** las páginas incluyen los dos idiomas a la vez y un script los alterna sin recargar. Con `?lang=es` se abren en español.
- **Temas:** modo oscuro y claro con seis paletas de color en el portfolio, y un botón para apagar las animaciones.
- **Protección de imágenes:** se bloquea arrastrar y hacer clic derecho sobre imágenes y videos. Frena el guardado casual, no es un DRM.

### 🗂️ Estructura del proyecto

```text
src/
├── assets/       imágenes que usan las páginas
├── components/   componentes .astro compartidos, más services/, sign/ y editpdf/
├── data/         contenido de la landing de servicios
├── layouts/      layouts base
├── lib/          lógica del cliente
├── pages/        un archivo por ruta
└── styles/       estilos globales y por producto
```

### 🚀 Desarrollo

```bash
git clone https://github.com/ysc-studio/frysccou-prtfl.git
cd frysccou-prtfl
bun install
bun dev
```

---

## 🖤 Credits / Créditos

Designed and engineered with passion by **Francisco Espindola**.
YSC is my studio: [ysc.com.ar](https://ysc.com.ar)

---

Copyright © 2024-2026 Francisco Espindola. Licensed under the MIT License.
