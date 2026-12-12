import type { PDFDocumentProxy } from "pdfjs-dist";

export type SourceKind = "pdf" | "image";

export interface PdfSource {
  id: string;
  kind: "pdf";
  name: string;
  bytes: Uint8Array;
  doc: PDFDocumentProxy;
  pageCount: number;
}

export interface ImageSource {
  id: string;
  kind: "image";
  name: string;
  bytes: Uint8Array;
  mime: "image/png" | "image/jpeg";
  width: number;
  height: number;
  url: string;
}

export type Source = PdfSource | ImageSource;

export type Rotation = 0 | 90 | 180 | 270;

export interface PageRef {
  id: string;
  sourceId: string;
  kind: SourceKind;
  pageIndex: number;
  baseRotation: number;
  rotation: Rotation;
  w: number;
  h: number;
  label: string;
}

export const MAX_BYTES = 80 * 1024 * 1024;
export const MAX_FILES = 40;

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function addRotation(base: number, extra: Rotation): Rotation {
  return (((base + extra) % 360) + 360) % 360 as Rotation;
}

export function isPdfFile(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

export function isImageFile(file: File) {
  return /^image\/(png|jpe?g)$/i.test(file.type) || /\.(png|jpe?g)$/i.test(file.name);
}

export async function loadPdfSource(file: File, pdfjs: typeof import("pdfjs-dist")): Promise<{ source: PdfSource; pages: PageRef[] }> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
  const id = uid();
  const pages: PageRef[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1, rotation: 0 });
    pages.push({
      id: uid(),
      sourceId: id,
      kind: "pdf",
      pageIndex: i - 1,
      baseRotation: page.rotate,
      rotation: 0,
      w: vp.width,
      h: vp.height,
      label: file.name,
    });
  }
  const source: PdfSource = { id, kind: "pdf", name: file.name, bytes, doc, pageCount: doc.numPages };
  return { source, pages };
}

export async function loadImageSource(file: File): Promise<{ source: ImageSource; pages: PageRef[] }> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const mime = /png$/i.test(file.type) || /\.png$/i.test(file.name) ? "image/png" : "image/jpeg";
  const blob = new Blob([bytes as BlobPart], { type: mime });
  const url = URL.createObjectURL(blob);
  const { width, height } = await new Promise<{ width: number; height: number }>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => reject(new Error("image"));
    img.src = url;
  });
  const id = uid();
  const source: ImageSource = { id, kind: "image", name: file.name, bytes, mime, width, height, url };
  const page: PageRef = {
    id: uid(),
    sourceId: id,
    kind: "image",
    pageIndex: 0,
    baseRotation: 0,
    rotation: 0,
    w: width,
    h: height,
    label: file.name,
  };
  return { source, pages: [page] };
}

export function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}
