import { useEffect, useRef, useState } from "react";
import type { PageRef, Source } from "./core";
import { addRotation } from "./core";
import {
  CheckedIcon,
  DragIcon,
  DuplicateIcon,
  MoveLeftIcon,
  MoveRightIcon,
  RotateLeftIcon,
  RotateRightIcon,
  TrashIcon,
  UncheckedIcon,
} from "./Icons";
import type { Key } from "./i18n";

const THUMB_W = 180;
const imageCache = new Map<string, Promise<HTMLImageElement>>();

function loadImageEl(url: string): Promise<HTMLImageElement> {
  let p = imageCache.get(url);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("img"));
      img.src = url;
    });
    imageCache.set(url, p);
  }
  return p;
}

interface Props {
  pageRef: PageRef;
  source: Source | undefined;
  index: number;
  total: number;
  selected: boolean;
  dragging: boolean;
  dragOver: boolean;
  t: (k: Key) => string;
  onToggleSelect: (id: string) => void;
  onRotateLeft: (id: string) => void;
  onRotateRight: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onMoveLeft: (id: string) => void;
  onMoveRight: (id: string) => void;
  onDragStart: (id: string) => void;
  onDragEnter: (id: string) => void;
  onDragEnd: () => void;
  onDrop: (id: string) => void;
}

export function PageThumb({
  pageRef,
  source,
  index,
  total,
  selected,
  dragging,
  dragOver,
  t,
  onToggleSelect,
  onRotateLeft,
  onRotateRight,
  onDuplicate,
  onDelete,
  onMoveLeft,
  onMoveRight,
  onDragStart,
  onDragEnter,
  onDragEnd,
  onDrop,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const angle = addRotation(pageRef.baseRotation, pageRef.rotation);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    const canvas = canvasRef.current;
    if (!canvas || !source) return;

    (async () => {
      if (source.kind === "pdf") {
        const page = await source.doc.getPage(pageRef.pageIndex + 1);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1, rotation: angle });
        const scale = THUMB_W / base.width;
        const vp = page.getViewport({ scale, rotation: angle });
        canvas.width = Math.ceil(vp.width);
        canvas.height = Math.ceil(vp.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
      } else {
        const img = await loadImageEl(source.url);
        if (cancelled) return;
        const rotated90 = angle % 180 !== 0;
        const outW = rotated90 ? source.height : source.width;
        const outH = rotated90 ? source.width : source.height;
        const scale = THUMB_W / outW;
        canvas.width = Math.ceil(outW * scale);
        canvas.height = Math.ceil(outH * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.drawImage(img, (-source.width * scale) / 2, (-source.height * scale) / 2, source.width * scale, source.height * scale);
        ctx.restore();
      }
      if (!cancelled) setReady(true);
    })().catch(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [source, pageRef.pageIndex, angle]);

  const ratio = pageRef.w && pageRef.h ? (angle % 180 === 0 ? pageRef.h / pageRef.w : pageRef.w / pageRef.h) : 1.3;

  return (
    <div
      className={"ep-thumb" + (selected ? " is-selected" : "") + (dragging ? " is-dragging" : "") + (dragOver ? " is-dragover" : "")}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        onDragStart(pageRef.id);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        onDragEnter(pageRef.id);
      }}
      onDragEnd={onDragEnd}
      onDrop={(e) => {
        e.preventDefault();
        onDrop(pageRef.id);
      }}
    >
      <div className="ep-thumb-top">
        <button type="button" className="ep-check" aria-pressed={selected} aria-label="select" onClick={() => onToggleSelect(pageRef.id)}>
          {selected ? <CheckedIcon /> : <UncheckedIcon />}
        </button>
        <span className="ep-drag" aria-hidden="true">
          <DragIcon />
        </span>
      </div>

      <div className="ep-thumb-body">
        <div className="ep-page" style={{ aspectRatio: `1 / ${ratio}` }}>
          <canvas ref={canvasRef} className={ready ? "is-ready" : ""} />
          {!ready && <span className="ep-thumb-loading" aria-hidden="true" />}
        </div>
      </div>

      <div className="ep-thumb-foot">
        <span className="ep-thumb-num">
          {index + 1} / {total}
        </span>
        <span className="ep-thumb-src" title={pageRef.label}>
          {pageRef.label}
        </span>
      </div>

      <div className="ep-thumb-actions">
        <button type="button" className="ep-ibtn" aria-label={t("moveLeft")} disabled={index === 0} onClick={() => onMoveLeft(pageRef.id)}>
          <MoveLeftIcon />
        </button>
        <button type="button" className="ep-ibtn" aria-label={t("rotateLeft")} onClick={() => onRotateLeft(pageRef.id)}>
          <RotateLeftIcon />
        </button>
        <button type="button" className="ep-ibtn" aria-label={t("rotateRight")} onClick={() => onRotateRight(pageRef.id)}>
          <RotateRightIcon />
        </button>
        <button type="button" className="ep-ibtn" aria-label={t("duplicate")} onClick={() => onDuplicate(pageRef.id)}>
          <DuplicateIcon />
        </button>
        <button type="button" className="ep-ibtn is-danger" aria-label={t("delete")} onClick={() => onDelete(pageRef.id)}>
          <TrashIcon />
        </button>
        <button type="button" className="ep-ibtn" aria-label={t("moveRight")} disabled={index === total - 1} onClick={() => onMoveRight(pageRef.id)}>
          <MoveRightIcon />
        </button>
      </div>
    </div>
  );
}
