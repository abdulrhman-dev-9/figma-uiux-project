import { useEffect, useMemo, useRef, useState } from "react";
import {
  Hand,
  MessageSquare,
  Minus,
  MousePointer2,
  PenTool,
  Plus,
  Play,
  Frame as FrameIcon,
  Grid3x3,
  Maximize2,
  Type,
} from "lucide-react";
import { EDGES, FRAMES, PAGES, type FrameDef, type PageId } from "./data";
import { BoardBody, DEFAULT_INST, type BoardCtx, type InstProps } from "./boards";
import { Inspector, LeftRail } from "./panels";
import { Present } from "./proto";
import { ScreenView } from "./screens";
import { Mark, NavCtx, cx } from "./ui";

const ZOOMS = [0.35, 0.45, 0.6, 0.75, 0.9, 1.1];
const PAD = 140;
const OX = 70;
const OY = 90;

/* ---------------------------------------------------------------- */
function GridOverlay({ f }: { f: FrameDef }) {
  const g = f.grid!;
  const colW = (f.w - 2 * g.margin - (g.cols - 1) * g.gutter) / g.cols;
  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {Array.from({ length: g.cols }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 h-full bg-tomato/[0.09]"
          style={{
            left: g.margin + i * (colW + g.gutter),
            width: colW,
            boxShadow: "inset 1px 0 0 rgba(216,69,42,.35), inset -1px 0 0 rgba(216,69,42,.35)",
          }}
        />
      ))}
      <div
        className="absolute top-0 h-full border-x border-dashed border-tomato/55"
        style={{ left: g.margin, width: f.w - 2 * g.margin }}
      />
    </div>
  );
}

function CanvasFrame({
  f,
  selected,
  gridOn,
  flashing,
  onSelect,
  children,
}: {
  f: FrameDef;
  selected: boolean;
  gridOn: boolean;
  flashing: boolean;
  onSelect: (id: string) => void;
  children: React.ReactNode;
}) {
  const isScreen = f.kind === "screen";
  return (
    <div
      className={cx("absolute", flashing && "flash")}
      style={{ left: f.x, top: f.y, width: f.w, height: f.h + 26 }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(f.id);
      }}
      data-frame={f.id}
    >
      <div
        className={cx(
          "absolute -top-[22px] left-0 flex w-full items-center gap-2 truncate font-mono text-[11px] leading-none",
          selected ? "text-tomato" : "text-ink-70"
        )}
      >
        <span className="min-w-0 truncate">{f.title}</span>
        {selected && (
          <span className="shrink-0 rounded-[3px] bg-tomato px-1.5 py-[3px] text-[10px] font-bold text-cream tabular-nums">
            {f.w} × {f.h}
          </span>
        )}
      </div>

      <div
        style={{ height: f.h }}
        className={cx(
          "absolute bottom-0 left-0 w-full overflow-hidden bg-cream transition-shadow duration-200",
          isScreen ? "rounded-[30px]" : "rounded-[6px]",
          selected
            ? "shadow-[0_0_0_2px_#D8452A,0_22px_46px_-26px_rgba(26,23,18,.75)]"
            : "shadow-[0_16px_40px_-28px_rgba(26,23,18,.85)] ring-1 ring-ink/15"
        )}
      >
        <div className={cx("h-full w-full", isScreen && "pointer-events-none")}>{children}</div>
        {gridOn && f.grid && <GridOverlay f={f} />}
      </div>

      {f.note && (
        <p className="absolute left-0 top-full mt-2 max-w-[430px] font-mono text-[11px] leading-[15px] text-tomato">
          ↳ {f.note}
        </p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- */
function FlowMap({ frames }: { frames: FrameDef[] }) {
  const byId = (id: string) => frames.find((f) => f.id === id);
  const paths = EDGES.map((e, i) => {
    const a = byId(e.from);
    const b = byId(e.to);
    if (!a || !b) return null;
    const sameRow = Math.abs(a.y - b.y) < 50;
    let d = "";
    if (sameRow && b.x > a.x && b.x - (a.x + a.w) < 430) {
      const sx = a.x + a.w;
      const sy = a.y + a.h / 2;
      const ex = b.x - 8;
      const ey = b.y + b.h / 2;
      d = `M ${sx} ${sy} C ${sx + 70} ${sy}, ${ex - 70} ${ey}, ${ex} ${ey}`;
    } else if (sameRow) {
      const sx = a.x + a.w / 2;
      const sy = a.y + a.h;
      const ex = b.x + b.w / 2;
      const ey = b.y + b.h + 8;
      d = `M ${sx} ${sy} C ${sx} ${sy + 90}, ${ex} ${ey + 90}, ${ex} ${ey}`;
    } else if (b.y > a.y) {
      const sx = a.x + a.w / 2;
      const sy = a.y + a.h;
      const ex = b.x + b.w / 2;
      const ey = b.y - 8;
      d = `M ${sx} ${sy} C ${sx} ${sy + 70}, ${ex} ${ey - 70}, ${ex} ${ey}`;
    } else {
      const sx = a.x + a.w / 2;
      const sy = a.y - 8;
      const ex = b.x + b.w / 2;
      const ey = b.y + b.h;
      d = `M ${sx} ${sy} C ${sx} ${sy - 70}, ${ex} ${ey + 70}, ${ex} ${ey}`;
    }
    return <path key={i} d={d} fill="none" stroke="#D8452A" strokeWidth={2} markerEnd="url(#arrow)" opacity={0.85} />;
  });

  const start = byId("s-welcome");
  return (
    <>
      <svg className="pointer-events-none absolute inset-0 z-10" width="100%" height="100%" aria-hidden="true">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#D8452A" />
          </marker>
        </defs>
        {paths}
      </svg>
      {start && (
        <div
          className="pointer-events-none absolute z-20 flex items-center gap-1.5 rounded-full bg-tomato px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.08em] text-cream uppercase shadow"
          style={{ left: start.x, top: start.y - 52 }}
        >
          <Play size={9} fill="currentColor" /> Flow starting point
        </div>
      )}
    </>
  );
}

/* ---------------------------------------------------------------- */
export default function App() {
  const [page, setPage] = useState<PageId>("screens");
  const [sel, setSel] = useState<string | null>("s-home");
  const [showGrid, setShowGrid] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(3);
  const [presenting, setPresenting] = useState(false);
  const [inst, setInst] = useState<InstProps>(DEFAULT_INST);
  const [flash, setFlash] = useState<string | null>(null);
  const [pending, setPending] = useState<string | null>(null);
  const [guide, setGuide] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const zoom = ZOOMS[zoomIdx];
  const frames = useMemo(() => FRAMES.filter((f) => f.page === page), [page]);
  const frame = FRAMES.find((f) => f.id === sel) ?? null;

  const bounds = useMemo(() => {
    const w = Math.max(...frames.map((f) => f.x + f.w), 600) + PAD + OX;
    const h = Math.max(...frames.map((f) => f.y + f.h), 400) + PAD + 60 + OY;
    return { w, h };
  }, [frames]);

  const gridOn = showGrid || page === "grid";

  /* jump to a frame from the golden-rules tickets */
  useEffect(() => {
    if (!pending) return;
    const f = FRAMES.find((x) => x.id === pending);
    const el = scrollRef.current;
    if (!f || !el) return;
    const t = window.setTimeout(() => {
      el.scrollTo({
        left: Math.max(0, (f.x + OX) * zoom - el.clientWidth / 2 + (f.w * zoom) / 2),
        top: Math.max(0, (f.y + OY) * zoom - 80),
        behavior: "smooth",
      });
      setFlash(pending);
      window.setTimeout(() => setFlash(null), 2600);
      setPending(null);
    }, 60);
    return () => window.clearTimeout(t);
  }, [pending, zoom]);

  const ctx: BoardCtx = {
    sel,
    onSelect: setSel,
    inst,
    setInst,
    jumpTo: (id) => {
      const f = FRAMES.find((x) => x.id === id);
      if (!f) return;
      setPage(f.page);
      setSel(id);
      setPending(id);
    },
    openProto: () => setPresenting(true),
  };

  const tools = [
    { icon: MousePointer2, label: "Move" },
    { icon: FrameIcon, label: "Frame" },
    { icon: PenTool, label: "Pen" },
    { icon: Type, label: "Text" },
    { icon: Hand, label: "Hand" },
    { icon: MessageSquare, label: "Comment" },
  ];
  const [tool, setTool] = useState(0);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-paper text-ink">
      {/* ============ toolbar ============ */}
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-rule bg-paper px-3">
        <div className="flex items-center gap-2.5 pr-2">
          <span className="grid h-7 w-7 place-items-center rounded-[6px] bg-tomato text-cream">
            <Mark size={16} />
          </span>
          <div className="hidden leading-none sm:block">
            <p className="text-[13px] font-semibold">Refectory</p>
            <p className="microlabel text-ink-45">UI/UX design file</p>
          </div>
        </div>

        <div className="hidden items-center gap-0.5 rounded-[8px] border border-rule bg-paper-2 px-1 py-1 md:flex">
          {tools.map((t, i) => (
            <button
              key={t.label}
              title={t.label}
              onClick={() => setTool(i)}
              className={cx(
                "grid h-7 w-7 place-items-center rounded-[5px] transition-colors",
                tool === i ? "bg-ink text-cream" : "text-ink-70 hover:bg-ink/[0.08]"
              )}
            >
              <t.icon size={14} />
            </button>
          ))}
        </div>

        <span className="hidden font-mono text-[11.5px] text-ink-45 lg:inline">
          {PAGES.find((p) => p.id === page)?.n} · {PAGES.find((p) => p.id === page)?.name}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setShowGrid((g) => !g)}
            className={cx(
              "flex h-8 items-center gap-1.5 rounded-[7px] border px-2.5 text-[12px] transition-colors",
              showGrid ? "border-tomato bg-tomato/10 text-tomato" : "border-rule text-ink-70 hover:border-ink/50"
            )}
            title="Toggle layout grid"
          >
            <Grid3x3 size={14} />
            <span className="hidden sm:inline">Layout grid</span>
          </button>

          <div className="hidden items-center gap-1 rounded-[7px] border border-rule px-1 sm:flex">
            <button
              onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
              className="grid h-6 w-6 place-items-center rounded text-ink-70 hover:bg-ink/[0.08]"
              aria-label="Zoom out"
            >
              <Minus size={13} />
            </button>
            <span className="w-11 text-center font-mono text-[11.5px] tabular-nums">{Math.round(zoom * 100)}%</span>
            <button
              onClick={() => setZoomIdx((z) => Math.min(ZOOMS.length - 1, z + 1))}
              className="grid h-6 w-6 place-items-center rounded text-ink-70 hover:bg-ink/[0.08]"
              aria-label="Zoom in"
            >
              <Plus size={13} />
            </button>
            <button
              onClick={() => setZoomIdx(1)}
              className="grid h-6 w-6 place-items-center rounded text-ink-70 hover:bg-ink/[0.08]"
              aria-label="Zoom to fit"
            >
              <Maximize2 size={12} />
            </button>
          </div>

          <button
            onClick={() => setPresenting(true)}
            className="flex h-8 items-center gap-1.5 rounded-[7px] bg-tomato px-3 text-[12.5px] font-semibold text-cream transition-colors hover:bg-tomato-dark"
          >
            <Play size={13} fill="currentColor" /> Present
          </button>
        </div>
      </header>

      {/* page chips (small screens) */}
      <div className="panel-scroll flex shrink-0 gap-1.5 overflow-x-auto border-b border-rule bg-paper px-3 py-2 lg:hidden">
        {PAGES.map((p) => (
          <button
            key={p.id}
            onClick={() => setPage(p.id)}
            className={cx(
              "flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[12px] transition-colors",
              page === p.id ? "border-ink bg-ink text-cream" : "border-rule text-ink-70"
            )}
          >
            <span className="font-mono text-[10.5px] opacity-70">{p.n}</span>
            {p.name}
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="hidden lg:flex">
          <LeftRail page={page} setPage={setPage} sel={sel} onSelect={setSel} />
        </div>

        {/* ============ canvas ============ */}
        <div className="relative flex min-w-0 flex-1">
        <main
          ref={scrollRef}
          className="dotgrid panel-scroll min-w-0 flex-1 overflow-auto"
          onClick={() => setSel(null)}
        >
          <div
            className="relative"
            style={{ width: bounds.w * zoom, height: bounds.h * zoom }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="absolute left-0 top-0 origin-top-left"
              style={{ transform: `scale(${zoom})`, width: bounds.w, height: bounds.h }}
            >
              <div className="absolute" style={{ left: OX, top: OY, width: bounds.w - OX, height: bounds.h - OY }}>
              {page === "screens" && <FlowMap frames={frames} />}
              {frames.map((f) => (
                <CanvasFrame
                  key={f.id}
                  f={f}
                  selected={sel === f.id}
                  gridOn={gridOn}
                  flashing={flash === f.id}
                  onSelect={setSel}
                >
                  {f.kind === "screen" ? (
                    <NavCtx.Provider value={{ go: () => {}, back: () => {}, enabled: false }}>
                      <ScreenView id={f.screen!} />
                    </NavCtx.Provider>
                  ) : (
                    <BoardBody frame={f} ctx={ctx} />
                  )}
                </CanvasFrame>
              ))}
              </div>
            </div>
          </div>

        </main>

          {/* ===== concept guide ===== */}
          {guide && (
            <aside className="absolute bottom-9 left-4 z-30 hidden w-[336px] overflow-hidden rounded-[10px] border border-ink/25 bg-paper shadow-[0_22px_50px_-22px_rgba(26,23,18,.75)] md:block">
              <div className="flex items-center justify-between bg-ink px-3.5 py-2 text-cream">
                <span className="microlabel">How this file answers the brief</span>
                <button onClick={() => setGuide(false)} aria-label="Close guide" className="text-cream/70 hover:text-cream">
                  ✕
                </button>
              </div>
              <ol className="flex flex-col">
                {[
                  { n: "01", t: "Layout grid", d: "4 col · 16 · 8 on every phone frame", a: "Show grids", go: () => { setPage("grid"); setShowGrid(true); } },
                  { n: "02", t: "Auto layout", d: "gap, padding, hug/fill read per frame", a: "Inspect a frame", go: () => { setPage("screens"); setSel("s-home"); } },
                  { n: "03", t: "Components", d: "8 sets · variant, boolean, text, swap", a: "Edit an instance", go: () => { setPage("components"); setSel("inst:button"); } },
                  { n: "04", t: "Prototype", d: "13 interactions · push, pop, overlay", a: "Present ▸", go: () => setPresenting(true) },
                  { n: "05", t: "Schneiderman ×8", d: "each rule tied to a real screen", a: "Read the rules", go: () => { setPage("rules"); setSel("r-1"); } },
                ].map((c) => (
                  <li key={c.n} className="flex items-start gap-2.5 border-b border-rule px-3.5 py-2.5 last:border-0">
                    <span className="mt-0.5 font-mono text-[11px] font-bold text-tomato">{c.n}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold leading-4">{c.t}</span>
                      <span className="block text-[12px] leading-4 text-ink-45">{c.d}</span>
                    </span>
                    <button
                      onClick={c.go}
                      className="mt-0.5 shrink-0 rounded-[6px] border border-ink/30 px-2 py-1 text-[11.5px] font-medium transition-colors hover:border-tomato hover:text-tomato"
                    >
                      {c.a}
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          )}

          {/* canvas watermark */}
          <div className="pointer-events-none absolute bottom-2.5 left-4 rounded-full bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-ink/45 backdrop-blur-sm">
            {PAGES.find((p) => p.id === page)?.name} — {frames.length} frames · {Math.round(zoom * 100)}%
          </div>
        </div>

        {/* ============ inspector ============ */}
        <div className="hidden xl:flex">
          <Inspector
            sel={sel}
            frame={frame}
            showGrid={showGrid}
            setShowGrid={setShowGrid}
            inst={inst}
            setInst={setInst}
            onPresent={() => setPresenting(true)}
          />
        </div>
      </div>

      {/* ============ status bar ============ */}
      <footer className="flex h-6 shrink-0 items-center gap-4 border-t border-rule bg-paper px-3 font-mono text-[10.5px] text-ink-45">
        <span className="flex items-center gap-1.5">
          <span className={cx("h-1.5 w-1.5 rounded-full", gridOn ? "bg-tomato" : "bg-ink/25")} />
          {gridOn ? "grid visible" : "grid hidden"}
        </span>
        <span className="hidden sm:inline">
          {frame ? `${frame.title} · ${frame.w}×${frame.h}` : "no selection"}
        </span>
        <span className="ml-auto hidden md:inline">auto layout · 8px rhythm</span>
        <span className="hidden md:inline">components 8 sets / 38 variants</span>
        <span className="hidden lg:inline">prototype 13 interactions</span>
        <span className="text-kitchen">schneiderman 8/8</span>
      </footer>

      {presenting && <Present onClose={() => setPresenting(false)} />}
    </div>
  );
}
