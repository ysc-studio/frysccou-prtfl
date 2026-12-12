# 🚀 Francisco Espindola — Portfolio (Web Engineer)

[![Astro](https://img.shields.io/badge/Astro-5.0+-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Deployment: Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel&logoColor=white)](https://vercel.com/)

> **"I believe the web deserves craftsmanship, not just code. That's why I don't just develop — I engineer every detail, from interface design to system architecture."**

Live at [ysc.com.ar](https://ysc.com.ar). My personal site: a project showcase, resume, and two small PDF tools, all bilingual (EN/ES).

---

## 🗺️ Navigation / Navegación

- [English Version](#english-readme)
- [Versión en Español](#version-espanol)

---

<a name="english-readme"></a>

## 🇬🇧 English Version

### 🛠️ Tech Stack

- **Core Engine:** [Astro 5](https://astro.build/) with `output: "server"` (SSR) and the [Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/), including its built-in image service.
- **Frontend Logic:** [React 19](https://react.dev/) for the interactive parts — the PDF editor and signer.
- **Language:** [TypeScript](https://www.typescriptlang.org/) across components and utilities.
- **PDF Engine:** [pdf-lib](https://pdf-lib.js.org/) and [pdfjs-dist](https://mozilla.github.io/pdf.js/) power the in-browser PDF tools (no server-side processing).
- **Visuals:** [Lucide](https://lucide.dev/) (`lucide-astro` and `lucide-react`) for icons.
- **Analytics:** [Vercel Analytics](https://vercel.com/analytics).
- **Runtime:** [Bun](https://bun.sh/) as package manager and dev runtime.

### ✨ What's on the site

- **🌍 Bilingual (EN/ES):** every page ships both languages at once; a small runtime script toggles which one is visible, with no page reload.
- **💎 Portfolio home (`/`):** an interactive project showcase (Laizy, TikLiveTTS, Tokenit, ZatoBox, ConSentido Cognitivo and more), a live Buenos Aires clock, and a contact section with WhatsApp/email deep links.
- **📄 Resume (`/resume`):** full experience, education and skills, rendered from structured data in the page itself.
- **✍️ Sign PDF (`/sign`):** draw or type a signature, add text blocks and dates, place them anywhere on the page, and export — all client-side.
- **📎 Edit PDF (`/edit-pdf`):** reorder, rotate, merge, split and insert image pages into a PDF, entirely in the browser.
- **🎮 Laizy (`/laizy`):** a standalone landing page for a game I built, plus `/laizy/play` which proxies into the game's Cloudflare Worker.
- **📂 Case studies (`/work/*`):** write-ups for Laizy, TikLiveTTS, Tokenit, ZatoBox and ConSentido Cognitivo.

### 🚀 Development Workflow

1. **Clone & Enter:**

   ```bash
   git clone https://github.com/frysccou/frysccou-portfolio.git
   cd frysccou-portfolio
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
- **Analítica:** [Vercel Analytics](https://vercel.com/analytics).
- **Runtime:** [Bun](https://bun.sh/) como gestor de paquetes y entorno de desarrollo.

### ✨ Qué tiene el sitio

- **🌍 Bilingüe (EN/ES):** cada página incluye los dos idiomas a la vez; un pequeño script en runtime alterna cuál se muestra, sin recargar la página.
- **💎 Home del portfolio (`/`):** una vidriera interactiva de proyectos (Laizy, TikLiveTTS, Tokenit, ZatoBox, ConSentido Cognitivo y más), un reloj en vivo de Buenos Aires, y una sección de contacto con links directos a WhatsApp y email.
- **📄 Currículum (`/resume`):** experiencia, educación y habilidades completas, generadas desde datos estructurados en la misma página.
- **✍️ Firmar PDF (`/sign`):** dibujá o escribí tu firma, agregá bloques de texto y fechas, ubicalos donde quieras en la página, y exportá — todo del lado del cliente.
- **📎 Editar PDF (`/edit-pdf`):** reordená, rotá, combiná, dividí e insertá páginas de imagen en un PDF, directo en el navegador.
- **🎮 Laizy (`/laizy`):** landing page independiente para un juego que desarrollé, más `/laizy/play`, que proxea hacia el Cloudflare Worker del juego.
- **📂 Case studies (`/work/*`):** artículos sobre Laizy, TikLiveTTS, Tokenit, ZatoBox y ConSentido Cognitivo.

---

## 🖤 Credits / Créditos

Designed and engineered with passion by **Francisco Espindola**.
Explore my creative studio: [Dot Studio](https://dotstudio.dev)

---

Copyright © 2024-2026 Francisco Espindola. Licensed under the MIT License.
