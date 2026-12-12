import { PDFDocument, degrees } from "pdf-lib";
import type { PageRef, Source } from "./core";

async function pdfLibDoc(cache: Map<string, Promise<PDFDocument>>, src: Source): Promise<PDFDocument | null> {
  if (src.kind !== "pdf") return null;
  let p = cache.get(src.id);
  if (!p) {
    p = PDFDocument.load(src.bytes, { ignoreEncryption: true });
    cache.set(src.id, p);
  }
  return p;
}

export async function buildPdf(sources: Map<string, Source>, order: PageRef[]): Promise<Uint8Array> {
  const out = await PDFDocument.create();
  const cache = new Map<string, Promise<PDFDocument>>();

  for (const ref of order) {
    const src = sources.get(ref.sourceId);
    if (!src) continue;

    if (src.kind === "pdf") {
      const doc = await pdfLibDoc(cache, src);
      if (!doc) continue;
      const [copied] = await out.copyPages(doc, [ref.pageIndex]);
      if (ref.rotation) copied.setRotation(degrees((copied.getRotation().angle + ref.rotation) % 360));
      out.addPage(copied);
    } else {
      const img = src.mime === "image/png" ? await out.embedPng(src.bytes) : await out.embedJpg(src.bytes);
      const page = out.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
      if (ref.rotation) page.setRotation(degrees(ref.rotation));
    }
  }

  return out.save({ useObjectStreams: true });
}

export async function buildPdfSubset(sources: Map<string, Source>, order: PageRef[], ids: Set<string>): Promise<Uint8Array> {
  return buildPdf(sources, order.filter((r) => ids.has(r.id)));
}
