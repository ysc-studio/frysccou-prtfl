import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  MAX_BYTES,
  MAX_FILES,
  chunk,
  isImageFile,
  isPdfFile,
  loadImageSource,
  loadPdfSource,
  uid,
} from "./core";
import type { PageRef, Source } from "./core";
import { buildPdf, buildPdfSubset } from "./exportPdf";
import { makeT, useLang } from "./i18n";
import { AddPdfIcon, CloseIcon, DownloadIcon, ImageIcon, RedoIcon, SplitIcon, UndoIcon, UploadIcon } from "./Icons";
import { PageThumb } from "./PageThumb";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

type Done = { name: string };

function triggerDownload(bytes: Uint8Array, name: string) {
  const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export default function EditPdfEditor() {
  const lang = useLang();
  const t = useMemo(() => makeT(lang), [lang]);

  const [sources, setSources] = useState<Map<string, Source>>(new Map());
  const [pages, setPages] = useState<PageRef[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragOverDrop, setDragOverDrop] = useState(false);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);
  const [splitting, setSplitting] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [splitOpen, setSplitOpen] = useState(false);
  const [splitSize, setSplitSize] = useState(1);
  const [dirty, setDirty] = useState(false);

  const past = useRef<PageRef[][]>([]);
  const future = useRef<PageRef[][]>([]);
  const pagesRef = useRef<PageRef[]>([]);
  pagesRef.current = pages;
  const sourcesRef = useRef<Map<string, Source>>(sources);
  sourcesRef.current = sources;

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const snapshot = useCallback(() => {
    past.current.push(pagesRef.current);
    if (past.current.length > 80) past.current.shift();
    future.current = [];
  }, []);

  const undo = useCallback(() => {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(pagesRef.current);
    setPages(prev);
    setSelected(new Set());
  }, []);

  const redo = useCallback(() => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(pagesRef.current);
    setPages(next);
    setSelected(new Set());
  }, []);

  const addFiles = async (files: File[]) => {
    if (!files.length) return;
    setError("");
    if (sourcesRef.current.size + files.length > MAX_FILES) {
      setError(t("tooMany"));
      return;
    }
    for (const f of files) {
      if (!isPdfFile(f) && !isImageFile(f)) {
        setError(t("notPdfOrImage"));
        return;
      }
      if (f.size > MAX_BYTES) {
        setError(t("tooBig"));
        return;
      }
    }
    setLoading(true);
    try {
      const newSources = new Map(sourcesRef.current);
      const newPages: PageRef[] = [];
      for (const f of files) {
        if (isPdfFile(f)) {
          const { source, pages: p } = await loadPdfSource(f, pdfjs);
          newSources.set(source.id, source);
          newPages.push(...p);
        } else {
          const { source, pages: p } = await loadImageSource(f);
          newSources.set(source.id, source);
          newPages.push(...p);
        }
      }
      snapshot();
      setSources(newSources);
      setPages((arr) => [...arr, ...newPages]);
      setDirty(true);
      setDone(null);
    } catch {
      setError(t("loadFail"));
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    if (dirty && !window.confirm(t("leave"))) return;
    sourcesRef.current.forEach((s) => {
      if (s.kind === "image") URL.revokeObjectURL(s.url);
    });
    setSources(new Map());
    setPages([]);
    setSelected(new Set());
    past.current = [];
    future.current = [];
    setDirty(false);
    setDone(null);
    setError("");
  };

  const toggleSelect = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const selectAll = () => setSelected(new Set(pages.map((p) => p.id)));
  const clearSelection = () => setSelected(new Set());

  const rotateOne = useCallback(
    (id: string, delta: 90 | -90) => {
      snapshot();
      setPages((arr) => arr.map((p) => (p.id === id ? { ...p, rotation: (((p.rotation + delta) % 360) + 360) % 360 as PageRef["rotation"] } : p)));
      setDirty(true);
      setDone(null);
    },
    [snapshot],
  );

  const rotateSelected = (delta: 90 | -90) => {
    if (!selected.size) return;
    snapshot();
    setPages((arr) => arr.map((p) => (selected.has(p.id) ? { ...p, rotation: (((p.rotation + delta) % 360) + 360) % 360 as PageRef["rotation"] } : p)));
    setDirty(true);
    setDone(null);
  };

  const duplicateOne = useCallback(
    (id: string) => {
      snapshot();
      setPages((arr) => {
        const idx = arr.findIndex((p) => p.id === id);
        if (idx === -1) return arr;
        const copy = { ...arr[idx], id: uid() };
        const next = arr.slice();
        next.splice(idx + 1, 0, copy);
        return next;
      });
      setDirty(true);
      setDone(null);
    },
    [snapshot],
  );

  const duplicateSelected = () => {
    if (!selected.size) return;
    snapshot();
    setPages((arr) => {
      const next: PageRef[] = [];
      for (const p of arr) {
        next.push(p);
        if (selected.has(p.id)) next.push({ ...p, id: uid() });
      }
      return next;
    });
    setDirty(true);
    setDone(null);
  };

  const deleteIds = useCallback(
    (ids: Set<string>) => {
      if (!ids.size) return;
      const msg = ids.size > 1 ? t("deleteConfirm") : t("deleteOneConfirm");
      if (!window.confirm(msg)) return;
      snapshot();
      setPages((arr) => arr.filter((p) => !ids.has(p.id)));
      setSelected((s) => {
        const n = new Set(s);
        ids.forEach((id) => n.delete(id));
        return n;
      });
      setDirty(true);
      setDone(null);
    },
    [snapshot, t],
  );

  const moveOne = useCallback((id: string, dir: -1 | 1) => {
    setPages((arr) => {
      const idx = arr.findIndex((p) => p.id === id);
      const j = idx + dir;
      if (idx === -1 || j < 0 || j >= arr.length) return arr;
      const next = arr.slice();
      [next[idx], next[j]] = [next[j], next[idx]];
      return next;
    });
    setDirty(true);
    setDone(null);
  }, []);

  const reorder = useCallback((fromId: string, toId: string) => {
    if (fromId === toId) return;
    snapshot();
    setPages((arr) => {
      const from = arr.findIndex((p) => p.id === fromId);
      const to = arr.findIndex((p) => p.id === toId);
      if (from === -1 || to === -1) return arr;
      const next = arr.slice();
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
    setDirty(true);
    setDone(null);
  }, [snapshot]);

  const baseName = useMemo(() => {
    const first = [...sources.values()].find((s) => s.kind === "pdf");
    const name = first?.name ?? [...sources.values()][0]?.name ?? "document";
    return name.replace(/\.(pdf|png|jpe?g)$/i, "");
  }, [sources]);

  const download = async () => {
    if (!pages.length) return;
    setExporting(true);
    setError("");
    try {
      const bytes = await buildPdf(sourcesRef.current, pagesRef.current);
      const name = `${baseName}-edited.pdf`;
      triggerDownload(bytes, name);
      setDone({ name });
      setDirty(false);
    } catch {
      setError(t("exportFail"));
    } finally {
      setExporting(false);
    }
  };

  const downloadSelected = async () => {
    if (!selected.size) return;
    setExporting(true);
    setError("");
    try {
      const bytes = await buildPdfSubset(sourcesRef.current, pagesRef.current, selected);
      triggerDownload(bytes, `${baseName}-selection.pdf`);
    } catch {
      setError(t("exportFail"));
    } finally {
      setExporting(false);
    }
  };

  const runSplit = async () => {
    if (!pages.length) return;
    setSplitting(true);
    setError("");
    try {
      const groups = chunk(pagesRef.current, Math.max(1, splitSize));
      for (let i = 0; i < groups.length; i++) {
        const bytes = await buildPdf(sourcesRef.current, groups[i]);
        triggerDownload(bytes, `${baseName}-part-${i + 1}.pdf`);
        if (i < groups.length - 1) await sleep(350);
      }
      setSplitOpen(false);
    } catch {
      setError(t("exportFail"));
    } finally {
      setSplitting(false);
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const isAllSelected = pages.length > 0 && selected.size === pages.length;

  if (!pages.length) {
    return (
      <div className="ep-drop-wrap">
        <label
          className={"ep-drop" + (dragOverDrop ? " is-over" : "") + (loading ? " is-loading" : "")}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverDrop(true);
          }}
          onDragLeave={() => setDragOverDrop(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOverDrop(false);
            void addFiles(Array.from(e.dataTransfer.files ?? []));
          }}
        >
          <input
            type="file"
            accept="application/pdf,.pdf,image/png,image/jpeg,.png,.jpg,.jpeg"
            multiple
            hidden
            onChange={(e) => {
              void addFiles(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
          <span className="ep-drop-icon">
            <UploadIcon size={44} />
          </span>
          <span className="ep-drop-title">{loading ? t("loading") : t("dropTitle")}</span>
          <span className="ep-drop-sub">{t("dropSub")}</span>
          <span className="ep-btn">{t("choose")}</span>
        </label>
        <p className="ep-privacy">◆ {t("privacyNote")}</p>
        {error && <p className="ep-error">{error}</p>}
      </div>
    );
  }

  return (
    <div className="ep-work">
      <div className="ep-toolbar">
        <div className="ep-toolbar-row">
          <span className="ep-summary">
            {sources.size} {t("files")} · {pages.length} {t("pages")}
          </span>
          <div className="ep-row">
            <button type="button" className="ep-chip" onClick={() => fileInputRef.current?.click()}>
              <AddPdfIcon /> {t("addFiles")}
            </button>
            <button type="button" className="ep-chip" onClick={() => imageInputRef.current?.click()}>
              <ImageIcon /> {t("addImages")}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              multiple
              hidden
              onChange={(e) => {
                void addFiles(Array.from(e.target.files ?? []));
                e.target.value = "";
              }}
            />
            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg,.png,.jpg,.jpeg"
              multiple
              hidden
              onChange={(e) => {
                void addFiles(Array.from(e.target.files ?? []));
                e.target.value = "";
              }}
            />
            <button type="button" className="ep-chip" onClick={undo} disabled={!past.current.length}>
              <UndoIcon /> {t("undo")}
            </button>
            <button type="button" className="ep-chip" onClick={redo} disabled={!future.current.length}>
              <RedoIcon /> {t("redo")}
            </button>
            <button type="button" className="ep-chip" onClick={reset}>
              <CloseIcon /> {t("newProject")}
            </button>
          </div>
        </div>

        <div className="ep-toolbar-row">
          <button type="button" className="ep-chip" onClick={isAllSelected ? clearSelection : selectAll}>
            {isAllSelected ? t("clearSelection") : t("selectAll")}
          </button>
          {selected.size > 0 && (
            <div className="ep-row ep-row-wrap">
              <span className="ep-selcount">
                {selected.size} {t("selected")}
              </span>
              <button type="button" className="ep-chip" onClick={() => rotateSelected(-90)}>
                {t("rotateLeft")}
              </button>
              <button type="button" className="ep-chip" onClick={() => rotateSelected(90)}>
                {t("rotateRight")}
              </button>
              <button type="button" className="ep-chip" onClick={duplicateSelected}>
                {t("duplicate")}
              </button>
              <button type="button" className="ep-chip" onClick={() => void downloadSelected()} disabled={exporting}>
                {t("extract")}
              </button>
              <button type="button" className="ep-chip is-danger" onClick={() => deleteIds(selected)}>
                {t("delete")}
              </button>
            </div>
          )}
        </div>
        <p className="ep-hint-text">{t("dragHint")}</p>
        {error && <p className="ep-error">{error}</p>}
      </div>

      <div className="ep-grid">
        {pages.map((p, i) => (
          <PageThumb
            key={p.id}
            pageRef={p}
            source={sources.get(p.sourceId)}
            index={i}
            total={pages.length}
            selected={selected.has(p.id)}
            dragging={dragId === p.id}
            dragOver={overId === p.id && dragId !== p.id}
            t={t}
            onToggleSelect={toggleSelect}
            onRotateLeft={(id) => rotateOne(id, -90)}
            onRotateRight={(id) => rotateOne(id, 90)}
            onDuplicate={duplicateOne}
            onDelete={(id) => deleteIds(new Set([id]))}
            onMoveLeft={(id) => moveOne(id, -1)}
            onMoveRight={(id) => moveOne(id, 1)}
            onDragStart={setDragId}
            onDragEnter={setOverId}
            onDragEnd={() => {
              setDragId(null);
              setOverId(null);
            }}
            onDrop={(id) => {
              if (dragId) reorder(dragId, id);
              setDragId(null);
              setOverId(null);
            }}
          />
        ))}
      </div>

      <div className="ep-footbar">
        <button type="button" className="ep-chip" onClick={() => setSplitOpen(true)} disabled={pages.length < 2}>
          <SplitIcon /> {t("split")}
        </button>
        <button type="button" className="ep-btn ep-btn-block" onClick={() => void download()} disabled={!pages.length || exporting}>
          {exporting ? t("exporting") : <>
            <DownloadIcon /> {t("merge")}
          </>}
        </button>
      </div>
      {done && (
        <div className="ep-done">
          <strong>✓ {t("doneTitle")}</strong>
          <p>{t("doneBody")}</p>
        </div>
      )}

      {splitOpen && (
        <div className="ep-modal" role="dialog" aria-modal="true">
          <div className="ep-modal-card">
            <div className="ep-modal-head">
              <span>{t("splitTitle")}</span>
              <button type="button" className="ep-x" aria-label={t("close")} onClick={() => setSplitOpen(false)}>
                <CloseIcon />
              </button>
            </div>
            <p className="ep-muted">{t("splitBody")}</p>
            <label className="ep-field">
              <span>{t("splitEvery")}</span>
              <input
                type="number"
                min={1}
                max={pages.length}
                value={splitSize}
                onChange={(e) => setSplitSize(Math.max(1, Math.min(pages.length, Number(e.target.value) || 1)))}
              />
            </label>
            <div className="ep-modal-foot">
              <button type="button" className="ep-btn ep-btn-ghost" onClick={() => setSplitOpen(false)}>
                {t("close")}
              </button>
              <button type="button" className="ep-btn" onClick={() => void runSplit()} disabled={splitting}>
                {splitting ? t("splitting") : t("splitRun")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
