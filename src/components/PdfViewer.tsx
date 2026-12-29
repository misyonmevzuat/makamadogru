import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import {
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  Search,
  X,
} from 'lucide-react';
import { LegislationPdfItem } from '../data/legislationPdfs';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerProps {
  pdf: LegislationPdfItem;
  heightClassName?: string;
  onClose?: () => void;
}

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  baseWidth: number;
  defaultAspectRatio: number;
  scrollRoot: HTMLElement | null;
  registerPageRef: (pageNumber: number, el: HTMLDivElement | null) => void;
  isSearchMatch: boolean;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({
  pdfDoc,
  pageNumber,
  baseWidth,
  defaultAspectRatio,
  scrollRoot,
  registerPageRef,
  isSearchMatch,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 3);
  const [pageSize, setPageSize] = useState<{ width: number; height: number }>(() => ({
    width: Math.round(baseWidth),
    height: Math.round(baseWidth * defaultAspectRatio),
  }));

  const setRefs = useCallback(
    (el: HTMLDivElement | null) => {
      containerRef.current = el;
      registerPageRef(pageNumber, el);
    },
    [pageNumber, registerPageRef]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !scrollRoot) return;

    const renderObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
          }
        }
      },
      { root: scrollRoot, rootMargin: '600px 0px' }
    );
    renderObserver.observe(el);

    return () => renderObserver.disconnect();
  }, [scrollRoot]);

  useEffect(() => {
    if (!shouldRender) return;

    let cancelled = false;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const unscaledViewport = page.getViewport({ scale: 1 });
        const fitScale = baseWidth / unscaledViewport.width;
        const viewport = page.getViewport({ scale: fitScale });

        setPageSize({
          width: Math.round(viewport.width),
          height: Math.round(viewport.height),
        });

        const canvas = canvasRef.current;
        if (!canvas) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.round(viewport.width)}px`;
        canvas.style.height = `${Math.round(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {
            // ignore cancellation errors
          }
        }

        const task = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });
        renderTaskRef.current = task;
        await task.promise;
      } catch (err: unknown) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          (err as { name: string }).name === 'RenderingCancelledException'
        ) {
          return;
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdfDoc, pageNumber, baseWidth, shouldRender]);

  return (
    <div
      ref={setRefs}
      style={{ width: pageSize.width, minHeight: pageSize.height }}
      className={`mx-auto bg-white shadow-sm rounded-md overflow-hidden border transition-colors ${
        isSearchMatch
          ? 'border-amber-500 ring-2 ring-amber-300 dark:ring-amber-500/50'
          : 'border-slate-200 dark:border-slate-700'
      }`}
    >
      <canvas ref={canvasRef} className="block bg-white pointer-events-none" />
    </div>
  );
};

export const PdfViewer: React.FC<PdfViewerProps> = ({
  pdf,
  heightClassName = 'h-[520px] sm:h-[660px]',
  onClose,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const mouseDragRef = useRef<{
    pointerId: number;
    startY: number;
    startScrollTop: number;
  } | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(640);
  const [defaultAspectRatio, setDefaultAspectRatio] = useState(1.414);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [matchedPages, setMatchedPages] = useState<number[]>([]);
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);

  // Measure scroll viewport width cleanly so each page fills the width nicely
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const usable = Math.max(260, el.clientWidth - 24);
      setContainerWidth(Math.min(820, usable));
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isExpanded]);

  // Load PDF bytes via same-origin fetch
  useEffect(() => {
    let cancelled = false;
    let activeTask: PDFDocumentLoadingTask | null = null;
    let createdBlobUrl: string | null = null;

    setIsLoading(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setNumPages(0);
    setMatchedPages([]);
    setActiveMatchIdx(0);
    setHasSearched(false);
    setSearchTerm('');
    pageRefs.current.clear();

    const loadPdf = async () => {
      try {
        const res = await fetch(pdf.path);
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const blob = new Blob([buffer], { type: 'application/pdf' });
        createdBlobUrl = URL.createObjectURL(blob);
        setBlobUrl(createdBlobUrl);

        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
        activeTask = loadingTask;
        const doc = await loadingTask.promise;
        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        const firstPage = await doc.getPage(1);
        const vp = firstPage.getViewport({ scale: 1 });
        if (!cancelled) {
          setDefaultAspectRatio(vp.height / vp.width);
          setPdfDoc(doc);
          setNumPages(doc.numPages);
          setIsLoading(false);
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTop = 0;
          }
        }
      } catch {
        if (!cancelled) {
          setErrorMsg('PDF belgesi yüklenirken bir hata oluştu.');
          setIsLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (activeTask) {
        activeTask.destroy().catch(() => undefined);
      }
      if (createdBlobUrl) {
        URL.revokeObjectURL(createdBlobUrl);
      }
      setBlobUrl(null);
    };
  }, [pdf.path]);

  const registerPageRef = useCallback((pageNumber: number, el: HTMLDivElement | null) => {
    if (el) {
      pageRefs.current.set(pageNumber, el);
    } else {
      pageRefs.current.delete(pageNumber);
    }
  }, []);

  const jumpToPage = useCallback((targetPage: number) => {
    const el = pageRefs.current.get(targetPage);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSearchInPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.trim().toLocaleLowerCase('tr-TR');
    if (!query || !pdfDoc) {
      setMatchedPages([]);
      setHasSearched(false);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);
    try {
      const matches: number[] = [];
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        const page = await pdfDoc.getPage(p);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ')
          .toLocaleLowerCase('tr-TR');
        if (pageText.includes(query)) {
          matches.push(p);
        }
      }
      setMatchedPages(matches);
      setActiveMatchIdx(0);
      if (matches.length > 0) {
        jumpToPage(matches[0]);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const cycleMatch = (dir: 1 | -1) => {
    if (matchedPages.length === 0) return;
    const nextIdx = (activeMatchIdx + dir + matchedPages.length) % matchedPages.length;
    setActiveMatchIdx(nextIdx);
    jumpToPage(matchedPages[nextIdx]);
  };

  // Allow mouse click-drag vertical scrolling in desktop preview alongside native touch scroll
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button > 0 || !scrollContainerRef.current) return;
    mouseDragRef.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
      startScrollTop: scrollContainerRef.current.scrollTop,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = mouseDragRef.current;
    if (!st || st.pointerId !== e.pointerId || !scrollContainerRef.current) return;
    const dy = e.clientY - st.startY;
    scrollContainerRef.current.scrollTop = st.startScrollTop - dy;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mouseDragRef.current?.pointerId === e.pointerId) {
      mouseDragRef.current = null;
    }
  };

  return (
    <div
      className={
        isExpanded
          ? 'fixed inset-3 z-50 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl shadow-2xl flex flex-col overflow-hidden'
          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col'
      }
    >
      {/* Clean Minimal Header */}
      <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-[#F0F7FF] dark:bg-slate-800/80 flex items-center justify-between gap-2">
        <h2 className="text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-200 truncate min-w-0">
          {pdf.code} — {pdf.title}
        </h2>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            title={isExpanded ? 'Küçült' : 'Tam Ekran'}
          >
            {isExpanded ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isExpanded ? 'Küçült' : 'Genişlet'}</span>
          </button>

          <a
            href={blobUrl ?? pdf.path}
            download={`${pdf.code}-${pdf.title}.pdf`}
            aria-label="PDF İndir"
            title="PDF İndir"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">İndir</span>
          </a>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="PDF okuyucuyu kapat"
              title="Kapat"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50 dark:hover:bg-rose-950/60 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Slim In-PDF Search Bar Only (no page numbers, no zoom) */}
      <div className="px-3 py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center gap-2 text-xs">
        <form onSubmit={handleSearchInPdf} className="flex items-center gap-1.5 w-full">
          <div className="relative flex-1">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setHasSearched(false);
                if (!e.target.value.trim()) {
                  setMatchedPages([]);
                }
              }}
              placeholder="PDF içinde madde veya kelime ara..."
              aria-label="PDF içinde ara"
              className="w-full pl-8 pr-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-md focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
            />
          </div>
          <button
            type="submit"
            disabled={!pdfDoc || isSearching}
            className="px-2.5 py-1 font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer disabled:opacity-50 shrink-0"
          >
            {isSearching ? '...' : 'Bul'}
          </button>
          {matchedPages.length > 0 && (
            <div className="flex items-center gap-1 font-mono-tabular text-[11px] text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded px-1.5 py-0.5 shrink-0">
              <span>
                {activeMatchIdx + 1}/{matchedPages.length}
              </span>
              <button
                type="button"
                onClick={() => cycleMatch(-1)}
                aria-label="Önceki eşleşme"
                className="hover:text-amber-950 dark:hover:text-white cursor-pointer"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => cycleMatch(1)}
                aria-label="Sonraki eşleşme"
                className="hover:text-amber-950 dark:hover:text-white cursor-pointer"
              >
                ↓
              </button>
            </div>
          )}
          {hasSearched && !isSearching && matchedPages.length === 0 && (
            <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">Yok</span>
          )}
        </form>
      </div>

      {/* Vertically Scrollable Document Viewport (touch & mouse drag up/down) */}
      <div
        ref={scrollContainerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: 'pan-y' }}
        className={`no-scrollbar bg-slate-200/75 dark:bg-slate-800/90 overflow-y-auto overflow-x-hidden p-3 space-y-2.5 select-none sm:cursor-grab sm:active:cursor-grabbing ${
          isExpanded ? 'flex-1' : heightClassName
        }`}
      >
        {isLoading && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-slate-600 dark:text-slate-300">
            <Loader2 className="w-6 h-6 animate-spin text-[#0F2942] dark:text-sky-300" />
            <p className="text-xs font-medium">PDF yükleniyor...</p>
          </div>
        )}

        {errorMsg && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center p-6">
            <p className="text-sm font-medium text-rose-700 dark:text-rose-400">{errorMsg}</p>
            <a
              href={pdf.path}
              download={`${pdf.code}-${pdf.title}.pdf`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF Dosyasını İndir</span>
            </a>
          </div>
        )}

        {!isLoading &&
          !errorMsg &&
          pdfDoc &&
          Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
            <PdfPageCanvas
              key={`${pdf.id}-${pageNum}`}
              pdfDoc={pdfDoc}
              pageNumber={pageNum}
              baseWidth={containerWidth}
              defaultAspectRatio={defaultAspectRatio}
              scrollRoot={scrollContainerRef.current}
              registerPageRef={registerPageRef}
              isSearchMatch={matchedPages.includes(pageNum)}
            />
          ))}
      </div>
    </div>
  );
};
