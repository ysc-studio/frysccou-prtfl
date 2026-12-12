import { useEffect, useState } from "react";

export type Lang = "en" | "es";

export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const read = () => setLang(document.documentElement.dataset.lang === "es" ? "es" : "en");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
    return () => mo.disconnect();
  }, []);
  return lang;
}

const D = {
  dropTitle: { en: "Drop your PDFs or images here", es: "Soltá tus PDFs o imágenes acá" },
  dropSub: { en: "or click to choose files · it never leaves your device", es: "o hacé click para elegir archivos · nunca sale de tu dispositivo" },
  choose: { en: "Choose files", es: "Elegir archivos" },
  addFiles: { en: "Add files", es: "Agregar archivos" },
  addImages: { en: "Add images", es: "Agregar imágenes" },
  loading: { en: "Opening files…", es: "Abriendo archivos…" },
  renderingPages: { en: "Rendering pages…", es: "Renderizando páginas…" },
  notPdfOrImage: { en: "Only PDF, JPG and PNG files are supported.", es: "Solo se admiten archivos PDF, JPG y PNG." },
  tooBig: { en: "That file is too large (max 80 MB).", es: "Ese archivo es demasiado pesado (máx. 80 MB)." },
  tooMany: { en: "Too many files at once (max 40).", es: "Demasiados archivos a la vez (máx. 40)." },
  loadFail: { en: "Could not open one of the files. It may be corrupted or password-protected.", es: "No se pudo abrir uno de los archivos. Puede estar dañado o protegido con contraseña." },
  exportFail: { en: "Could not generate the PDF. Try again.", es: "No se pudo generar el PDF. Probá de nuevo." },
  emptyTitle: { en: "No pages left", es: "No quedan páginas" },
  emptyBody: { en: "Add a PDF or an image to start organizing your document.", es: "Agregá un PDF o una imagen para empezar a organizar tu documento." },
  pages: { en: "pages", es: "páginas" },
  files: { en: "files", es: "archivos" },
  selected: { en: "selected", es: "seleccionadas" },
  selectAll: { en: "Select all", es: "Seleccionar todo" },
  clearSelection: { en: "Clear selection", es: "Quitar selección" },
  undo: { en: "Undo", es: "Deshacer" },
  redo: { en: "Redo", es: "Rehacer" },
  rotateLeft: { en: "Rotate left", es: "Rotar izquierda" },
  rotateRight: { en: "Rotate right", es: "Rotar derecha" },
  duplicate: { en: "Duplicate", es: "Duplicar" },
  delete: { en: "Delete", es: "Eliminar" },
  moveLeft: { en: "Move earlier", es: "Mover antes" },
  moveRight: { en: "Move later", es: "Mover después" },
  deleteConfirm: { en: "Remove the selected pages? You can still undo it.", es: "¿Quitar las páginas seleccionadas? Todavía podés deshacerlo." },
  deleteOneConfirm: { en: "Remove this page? You can still undo it.", es: "¿Quitar esta página? Todavía podés deshacerlo." },
  page: { en: "Page", es: "Página" },
  of: { en: "of", es: "de" },
  merge: { en: "Merge & download", es: "Combinar y descargar" },
  download: { en: "Download PDF", es: "Descargar PDF" },
  downloadSelected: { en: "Download selected", es: "Descargar selección" },
  exporting: { en: "Generating…", es: "Generando…" },
  doneTitle: { en: "PDF downloaded", es: "PDF descargado" },
  doneBody: { en: "Your file is in your downloads folder.", es: "Tu archivo está en tu carpeta de descargas." },
  split: { en: "Split", es: "Dividir" },
  splitTitle: { en: "Split document", es: "Dividir documento" },
  splitBody: { en: "Split every N pages into a separate file. Each part downloads one after another.", es: "Dividí cada N páginas en un archivo separado. Cada parte se descarga una después de la otra." },
  splitEvery: { en: "Pages per file", es: "Páginas por archivo" },
  splitRun: { en: "Split & download", es: "Dividir y descargar" },
  splitting: { en: "Splitting…", es: "Dividiendo…" },
  extract: { en: "Extract selection", es: "Extraer selección" },
  close: { en: "Close", es: "Cerrar" },
  newProject: { en: "New project", es: "Nuevo proyecto" },
  leave: { en: "You have unsaved changes.", es: "Tenés cambios sin guardar." },
  privacyNote: { en: "Processed 100% in your browser. Nothing is uploaded.", es: "Procesado 100% en tu navegador. No se sube nada." },
  acceptLink: { en: "Terms & privacy", es: "Términos y privacidad" },
  sourceBadge: { en: "from", es: "de" },
  dragHint: { en: "Drag to reorder · select pages to act on several at once", es: "Arrastrá para reordenar · seleccioná páginas para actuar sobre varias a la vez" },
} as const;

export type Key = keyof typeof D;

export function makeT(lang: Lang) {
  return (k: Key) => D[k][lang];
}
