import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, Grid2x2, X } from "lucide-react";
import type { ScreenId } from "./data";
import { SCREEN_TITLES, ScreenView } from "./screens";
import { Mark, NavCtx, cx } from "./ui";

const ORDER: ScreenId[] = [
  "welcome",
  "home",
  "item",
  "allergens",
  "docket",
  "checkout",
  "confirmed",
  "status",
  "account",
  "declined",
];

const EASE: [number, number, number, number] = [0.2, 0, 0, 1];
const TABS: ScreenId[] = ["home", "status", "account"];

export function Present({ onClose }: { onClose: () => void }) {
  const [stack, setStack] = useState<ScreenId[]>(["welcome"]);
  const [dir, setDir] = useState<number>(1);
  const [hotspots, setHotspots] = useState(false);
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null);
  const [scale, setScale] = useState(1);
  const current = stack[stack.length - 1];

  const go = useCallback(
    (s: ScreenId) => {
      setDir(TABS.includes(s) && TABS.includes(current) ? 0 : 1);
      setStack((st) => [...st, s]);
    },
    [current]
  );

  const back = useCallback(() => {
    setDir(-1);
    setStack((st) => (st.length > 1 ? st.slice(0, -1) : st));
  }, []);

  const jump = useCallback((s: ScreenId) => {
    setDir(1);
    setStack([s]);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, back]);

  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerHeight - 136) / 812));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const nav = { go, back, enabled: true };

  const variants = {
    enter: (d: number) => (d === 0 ? { opacity: 0, x: 0 } : d === 1 ? { opacity: 1, x: "100%" } : { opacity: 1, x: "-32%" }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) =>
      d === 0 ? { opacity: 0, x: 0 } : d === 1 ? { opacity: 0.35, x: "-32%" } : { opacity: 1, x: "100%" },
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="fixed inset-0 z-50 flex flex-col bg-[#100e0b]">
      <header className="flex h-12 shrink-0 items-center gap-3 border-b border-white/10 bg-[#17140f] px-4 text-cream">
        <span className="flex items-center gap-2 text-tomato">
          <Mark size={18} />
          <span className="microlabel text-cream/60">Presenting · Refectory</span>
        </span>
        <span className="h-4 w-px bg-white/15" />
        <span className="hidden truncate font-mono text-[12px] text-cream/80 sm:block">
          {stack.length > 1 && <span className="text-cream/40">{stack.length - 1} · </span>}
          {SCREEN_TITLES[current]}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setHotspots((h) => !h)}
            className={cx(
              "flex h-8 items-center gap-1.5 rounded-[7px] border px-2.5 text-[12px] transition-colors",
              hotspots ? "border-mustard bg-mustard/20 text-mustard" : "border-white/20 text-cream/70 hover:border-white/50"
            )}
          >
            <Grid2x2 size={13} /> <span className="hidden sm:inline">Hotspots</span>
          </button>
          <button
            onClick={back}
            disabled={stack.length === 1}
            className="flex h-8 items-center gap-1 rounded-[7px] border border-white/20 px-2.5 text-[12px] text-cream/70 transition-colors hover:border-white/50 disabled:opacity-35"
          >
            <ChevronLeft size={14} /> Back
          </button>
          <button
            onClick={onClose}
            className="flex h-8 items-center gap-1.5 rounded-[7px] bg-tomato px-3 text-[12px] font-semibold text-cream transition-colors hover:bg-tomato-dark"
          >
            <X size={14} /> Stop
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <nav className="panel-scroll hidden w-[212px] shrink-0 overflow-y-auto border-r border-white/10 bg-[#17140f] py-3 lg:block">
          <p className="microlabel px-4 pb-2 text-cream/40">Screens · 10</p>
          {ORDER.map((s, i) => (
            <button
              key={s}
              onClick={() => jump(s)}
              className={cx(
                "flex h-8 w-full items-center gap-2.5 px-4 text-left text-[12.5px] transition-colors",
                current === s ? "bg-tomato/15 text-cream" : "text-cream/55 hover:bg-white/[0.06] hover:text-cream/85"
              )}
            >
              <span className={cx("font-mono text-[11px]", current === s ? "text-tomato" : "text-cream/30")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{SCREEN_TITLES[s]}</span>
            </button>
          ))}
          <div className="mt-4 border-t border-white/10 px-4 pt-3">
            <p className="microlabel text-cream/40">Flow entry</p>
            <p className="mt-1.5 text-[12px] leading-4 text-cream/55">
              Welcome → Home → Docket → Checkout → Printed → Status
            </p>
            <p className="mt-3 text-[11.5px] leading-4 text-cream/35">Esc leaves the player · ← steps back</p>
          </div>
        </nav>

        <div
          className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden p-6"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setRipple({ id: Date.now(), x: e.clientX - r.left, y: e.clientY - r.top });
          }}
        >
          <div className={cx("proto relative", hotspots && "all-hotspots")} style={{ transform: `scale(${scale})` }}>
            <div className="relative h-[812px] w-[375px] overflow-hidden rounded-[44px] border-[10px] border-[#0b0a08] bg-cream shadow-[0_40px_90px_-30px_rgba(0,0,0,.9)] ring-1 ring-white/10">
              <div className="pointer-events-none absolute left-1/2 top-0 z-30 h-[26px] w-[112px] -translate-x-1/2 rounded-b-[14px] bg-[#0b0a08]" />
              <NavCtx.Provider value={nav}>
                <AnimatePresence initial={false} custom={dir}>
                  <motion.div
                    key={current}
                    custom={dir}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.26, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <ScreenView id={current} />
                  </motion.div>
                </AnimatePresence>
              </NavCtx.Provider>
              <span className="pointer-events-none absolute bottom-2 left-1/2 z-30 h-1 w-32 -translate-x-1/2 rounded-full bg-ink/25" />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/55 px-3.5 py-1.5 font-mono text-[11px] text-cream/70 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-tomato pulse-dot" />
            {ORDER.indexOf(current) + 1} / 10 · {hotspots ? "hotspots outlined" : "tap the interactive elements"}
          </div>

          {ripple && (
            <motion.span
              key={ripple.id}
              initial={{ opacity: 0.5, scale: 0.3 }}
              animate={{ opacity: 0, scale: 2.4 }}
              transition={{ duration: 0.55, ease: EASE }}
              onAnimationComplete={() => setRipple(null)}
              className="pointer-events-none absolute h-16 w-16 rounded-full border-2 border-tomato"
              style={{ left: ripple.x - 32, top: ripple.y - 32 }}
            />
          )}
        </div>
      </div>
    </div>
    </MotionConfig>
  );
}
