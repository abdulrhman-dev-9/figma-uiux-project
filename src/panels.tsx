import { ChevronDown, Eye, EyeOff, Frame as FrameIcon, Grid3x3, Layers, Lock, MousePointerClick, Play, Diamond, Type as TypeIcon } from "lucide-react";
import { useState } from "react";
import { EDGES, FRAMES, PAGES, type FrameDef, type PageId } from "./data";
import { LAYER_ICONS, type InstProps } from "./boards";
import { BTN_STATES, BTN_TYPES, ICONS, Mark, cx, type BtnState, type BtnType, type FieldState } from "./ui";

const inputCls =
  "h-8 w-full rounded-[6px] border border-ink/20 bg-cream px-2 font-mono text-[12px] text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/15";

/* ==================================================================== */
/*  LEFT RAIL — pages + layers                                          */
/* ==================================================================== */
export function LeftRail({
  page,
  setPage,
  sel,
  onSelect,
}: {
  page: PageId;
  setPage: (p: PageId) => void;
  sel: string | null;
  onSelect: (id: string) => void;
}) {
  const frames = FRAMES.filter((f) => f.page === page);
  return (
    <aside className="panel-scroll flex h-full w-[252px] shrink-0 flex-col overflow-y-auto border-r border-rule bg-paper">
      <div className="flex items-center gap-2.5 border-b border-rule px-3.5 py-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[7px] bg-tomato text-cream">
          <Mark size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-4">Refectory — UI/UX file</p>
          <p className="microlabel text-ink-45">Marlowe catering · v1.4</p>
        </div>
        <ChevronDown size={14} className="text-ink-45" />
      </div>

      <div className="px-3.5 pb-1.5 pt-3">
        <p className="microlabel text-ink-45">Pages</p>
      </div>
      <nav className="flex flex-col px-2 pb-2">
        {PAGES.map((p) => {
          const on = page === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setPage(p.id)}
              className={cx(
                "flex h-8 items-center gap-2 rounded-[6px] px-2 text-left text-[13px] transition-colors",
                on ? "bg-ink text-cream" : "text-ink-70 hover:bg-ink/[0.07]"
              )}
            >
              <span className={cx("font-mono text-[11px]", on ? "text-mustard" : "text-ink-45")}>{p.n}</span>
              <span className="flex-1 truncate">{p.name}</span>
              <span className={cx("font-mono text-[10.5px]", on ? "text-cream/60" : "text-ink-45")}>
                {FRAMES.filter((f) => f.page === p.id).length}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="flex items-center justify-between border-y border-rule px-3.5 py-2">
        <p className="microlabel text-ink-45">Layers</p>
        <div className="flex gap-1.5 text-ink-45">
          <Layers size={13} />
          <Lock size={13} />
        </div>
      </div>

      <div className="flex flex-col px-2 py-2 pb-6">
        {frames.map((f, fi) => {
          const on = sel === f.id;
          const Icon = LAYER_ICONS[fi % LAYER_ICONS.length];
          return (
            <div key={f.id}>
              <button
                onClick={() => onSelect(f.id)}
                className={cx(
                  "group flex h-[30px] w-full items-center gap-2 rounded-[6px] px-2 text-left text-[12.5px] transition-colors",
                  on ? "bg-tomato/12 text-ink" : "text-ink-70 hover:bg-ink/[0.06]"
                )}
              >
                <Icon size={13} className={cx("shrink-0", on ? "text-tomato" : "text-ink-45")} />
                <span className="flex-1 truncate">{f.title}</span>
              </button>
              {on && f.layers && (
                <div className="ml-[13px] border-l border-rule pl-1.5">
                  {f.layers.map((l, i) => {
                    const LIcon = LAYER_ICONS[(i + 1) % LAYER_ICONS.length];
                    return (
                      <button
                        key={l}
                        className="flex h-[26px] w-full items-center gap-2 rounded-[5px] px-1.5 text-left text-[12px] text-ink-45 transition-colors hover:bg-ink/[0.06] hover:text-ink-70"
                      >
                        <LIcon size={12} className="shrink-0" />
                        <span className="truncate">{l}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {frames.length === 0 && <p className="px-2 py-3 text-[12px] text-ink-45">No frames on this page.</p>}
      </div>
    </aside>
  );
}

/* ==================================================================== */
/*  RIGHT RAIL — inspector                                              */
/* ==================================================================== */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <span className="microlabel w-[74px] shrink-0 text-ink-45">{label}</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}

function ChipSet<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={cx(
            "h-7 rounded-[6px] border px-2 text-[11.5px] font-medium transition-colors",
            value === o ? "border-ink bg-ink text-cream" : "border-ink/20 bg-cream text-ink-70 hover:border-ink/55"
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Section({ title, children, right }: { title: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <section className="border-b border-rule px-3.5 py-3">
      <div className="mb-1.5 flex items-center justify-between">
        <p className="microlabel text-ink-45">{title}</p>
        {right}
      </div>
      {children}
    </section>
  );
}

export function Inspector({
  sel,
  frame,
  showGrid,
  setShowGrid,
  inst,
  setInst,
  onPresent,
}: {
  sel: string | null;
  frame: FrameDef | null;
  showGrid: boolean;
  setShowGrid: (v: boolean) => void;
  inst: InstProps;
  setInst: (fn: (p: InstProps) => InstProps) => void;
  onPresent: () => void;
}) {
  const [tab, setTab] = useState<"design" | "prototype">("design");
  const isInst = !!sel?.startsWith("inst:");
  const interactions = frame ? EDGES.filter((e) => e.from === frame.id) : [];

  const patch = <K extends keyof InstProps>(k: K, p: Partial<InstProps[K]>) =>
    setInst((prev) => ({ ...prev, [k]: { ...prev[k], ...p } }));

  return (
    <aside className="panel-scroll flex h-full w-[288px] shrink-0 flex-col overflow-y-auto border-l border-rule bg-paper">
      <div className="flex shrink-0 border-b border-rule">
        {(["design", "prototype"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cx(
              "relative h-9 flex-1 text-[12.5px] font-semibold capitalize transition-colors",
              tab === t ? "text-ink" : "text-ink-45 hover:text-ink-70"
            )}
          >
            {t === "design" ? "Design" : "Prototype"}
            {tab === t && <span className="absolute inset-x-4 bottom-0 h-[2px] bg-tomato" />}
          </button>
        ))}
      </div>

      {/* selection header */}
      <div className="flex items-start gap-2 border-b border-rule px-3.5 py-3">
        <span
          className={cx(
            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[5px]",
            isInst ? "bg-tomato/15 text-tomato" : "bg-ink/10 text-ink-70"
          )}
        >
          {isInst ? <Diamond size={13} fill="currentColor" /> : <FrameIcon size={13} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-4">
            {isInst
              ? sel === "inst:button"
                ? "Button / Instance"
                : sel === "inst:chip"
                  ? "Chip / Instance"
                  : "Text field / Instance"
              : frame?.title ?? "Nothing selected"}
          </p>
          <p className="microlabel text-ink-45">
            {isInst ? "Component instance" : frame ? frame.kind : "Click a frame on the canvas"}
          </p>
        </div>
      </div>

      {tab === "design" ? (
        <>
          {isInst && (
            <>
              <Section title="Component properties" right={<span className="font-mono text-[10.5px] text-tomato">LIVE</span>}>
                {sel === "inst:button" && (
                  <div className="flex flex-col gap-2.5">
                    <Row label="Type">
                      <ChipSet value={inst.button.type} options={BTN_TYPES} onChange={(v) => patch("button", { type: v as BtnType })} />
                    </Row>
                    <Row label="State">
                      <ChipSet value={inst.button.state} options={BTN_STATES} onChange={(v) => patch("button", { state: v as BtnState })} />
                    </Row>
                    <Row label="Label">
                      <input className={inputCls} value={inst.button.label} onChange={(e) => patch("button", { label: e.target.value })} />
                    </Row>
                    <Row label="Icon">
                      <button
                        onClick={() => patch("button", { icon: !inst.button.icon })}
                        className={cx(
                          "h-7 rounded-[6px] border px-2 font-mono text-[11.5px] transition-colors",
                          inst.button.icon ? "border-ink bg-ink text-cream" : "border-ink/20 bg-cream text-ink-45"
                        )}
                      >
                        {String(inst.button.icon)}
                      </button>
                      <span className="text-[11px] text-ink-45">boolean</span>
                    </Row>
                    <Row label="Icon swap">
                      <select
                        value={inst.button.iconKey}
                        onChange={(e) => patch("button", { iconKey: e.target.value })}
                        className={cx(inputCls, "cursor-pointer")}
                      >
                        {Object.keys(ICONS).map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </Row>
                  </div>
                )}

                {sel === "inst:chip" && (
                  <div className="flex flex-col gap-2.5">
                    <Row label="State">
                      <ChipSet
                        value={inst.chip.state}
                        options={["Unselected", "Selected", "Disabled"] as const}
                        onChange={(v) => patch("chip", { state: v })}
                      />
                    </Row>
                    <Row label="Label">
                      <input className={inputCls} value={inst.chip.label} onChange={(e) => patch("chip", { label: e.target.value })} />
                    </Row>
                  </div>
                )}

                {sel === "inst:field" && (
                  <div className="flex flex-col gap-2.5">
                    <Row label="State">
                      <ChipSet
                        value={inst.field.state}
                        options={["Default", "Focus", "Filled", "Error"] as const}
                        onChange={(v) => patch("field", { state: v as FieldState })}
                      />
                    </Row>
                    <Row label="Label">
                      <input className={inputCls} value={inst.field.label} onChange={(e) => patch("field", { label: e.target.value })} />
                    </Row>
                    <Row label="Icon swap">
                      <select
                        value={inst.field.iconKey}
                        onChange={(e) => patch("field", { iconKey: e.target.value })}
                        className={cx(inputCls, "cursor-pointer")}
                      >
                        {Object.keys(ICONS).map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </Row>
                  </div>
                )}
              </Section>
              <Section title="Instance">
                <div className="flex flex-col gap-1 font-mono text-[11.5px] text-ink-70">
                  <div className="flex justify-between">
                    <span className="text-ink-45">Main component</span>
                    <span>{sel === "inst:button" ? "Button / Primary" : sel === "inst:chip" ? "Chip / Selected" : "Text field / Focus"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-45">Overrides</span>
                    <span className="text-tomato">{sel === "inst:button" ? "4" : "2"}</span>
                  </div>
                </div>
              </Section>
            </>
          )}

          {frame && !isInst && (
            <>
              <Section title="Frame" right={<span className="font-mono text-[10.5px] text-ink-45">{frame.kind}</span>}>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[12px]">
                  {[
                    ["X", frame.x],
                    ["Y", frame.y],
                    ["W", frame.w],
                    ["H", frame.h],
                  ].map(([k, v]) => (
                    <label key={k as string} className="flex h-7 items-center gap-1.5 rounded-[6px] border border-ink/18 bg-cream px-2">
                      <span className="text-ink-45">{k}</span>
                      <input readOnly value={v as number} className="w-full bg-transparent text-right tabular-nums outline-none" />
                    </label>
                  ))}
                </div>
              </Section>

              {frame.auto && (
                <Section title="Auto layout" right={<span className="font-mono text-[10.5px] text-kitchen">ON</span>}>
                  <div className="flex flex-col gap-1.5">
                    <Row label="Direction">
                      <div className="flex overflow-hidden rounded-[6px] border border-ink/20">
                        {(["vertical", "horizontal"] as const).map((d) => (
                          <span
                            key={d}
                            className={cx(
                              "px-2 py-1 text-[11.5px]",
                              frame.auto!.dir === d ? "bg-ink text-cream" : "bg-cream text-ink-45"
                            )}
                          >
                            {d === "vertical" ? "↕ V" : "↔ H"}
                          </span>
                        ))}
                      </div>
                    </Row>
                    <Row label="Gap">
                      <span className="font-mono text-[12px] tabular-nums">{frame.auto.gap}</span>
                      <span className="text-[11px] text-ink-45">px</span>
                    </Row>
                    <Row label="Padding">
                      <span className="font-mono text-[12px] tabular-nums">{frame.auto.pad.join("  ")}</span>
                    </Row>
                    <Row label="Align">
                      <span className="truncate text-[11.5px] text-ink-70">{frame.auto.align}</span>
                    </Row>
                    <Row label="Sizing">
                      <span className="rounded-[5px] border border-ink/20 bg-cream px-1.5 py-0.5 font-mono text-[11px]">
                        {frame.auto.sizing}
                      </span>
                    </Row>
                  </div>
                </Section>
              )}

              {frame.grid && (
                <Section
                  title="Layout grid"
                  right={
                    <button onClick={() => setShowGrid(!showGrid)} className="flex items-center gap-1 text-ink-45 hover:text-ink">
                      {showGrid ? <Eye size={13} /> : <EyeOff size={13} />}
                      <span className="font-mono text-[10.5px]">{showGrid ? "on" : "off"}</span>
                    </button>
                  }
                >
                  <div className="flex items-center gap-2.5 rounded-[7px] border border-ink/18 bg-cream px-2.5 py-2">
                    <Grid3x3 size={14} className="text-tomato" />
                    <span className="font-mono text-[12px] tabular-nums">
                      {frame.grid.cols} columns · {frame.grid.margin} margin · {frame.grid.gutter} gutter
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-[16px] text-ink-45">
                    Column width computes to{" "}
                    <span className="font-mono text-ink-70">
                      {(
                        (frame.w - 2 * frame.grid.margin - (frame.grid.cols - 1) * frame.grid.gutter) /
                        frame.grid.cols
                      ).toFixed(1)}
                    </span>
                    px. Every element snaps to it.
                  </p>
                </Section>
              )}

              <Section title="Appearance">
                <div className="flex flex-col gap-1.5 font-mono text-[11.5px]">
                  <div className="flex items-center justify-between">
                    <span className="text-ink-45">Fill</span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-3.5 w-3.5 rounded-[3px] border border-ink/25 bg-cream" /> #FBF7EF
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-45">Stroke</span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-3.5 w-3.5 rounded-[3px] border border-ink/25 bg-rule" /> #C9C1B2 · 1
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-ink-45">Corner</span>
                    <span>{frame.kind === "screen" ? "30" : "6"}</span>
                  </div>
                </div>
              </Section>
            </>
          )}

          {!frame && !isInst && (
            <div className="px-3.5 py-6 text-center">
              <p className="text-[13px] font-semibold">Nothing selected</p>
              <p className="mt-1 text-[12.5px] leading-[17px] text-ink-45">
                Pick a frame on the canvas to read its auto layout, grid and constraints — or pick an instance on page 02
                to edit component properties.
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <Section title="Interaction" right={<MousePointerClick size={13} className="text-ink-45" />}>
            {interactions.length > 0 ? (
              <div className="flex flex-col gap-2">
                {interactions.map((e, i) => (
                  <div key={i} className="rounded-[8px] border border-ink/18 bg-cream p-2.5">
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
                      {e.trigger}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-ink-45">
                      <span>{e.action}</span>
                      <span className="text-ink-70">{e.transition}</span>
                    </div>
                    <div className="mt-1 truncate font-mono text-[11px] text-tomato">
                      → {FRAMES.find((f) => f.id === e.to)?.title}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[12.5px] leading-[17px] text-ink-45">
                {frame ? "This frame only receives interactions (see the frames that navigate to it)." : "Select a frame to read its interactions."}
              </p>
            )}
          </Section>

          <Section title="Flow">
            <div className="rounded-[8px] border border-ink/18 bg-cream p-2.5 font-mono text-[11.5px]">
              <div className="flex justify-between">
                <span className="text-ink-45">Start</span>
                <span>01 · Welcome & sign-in</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-ink-45">Screens</span>
                <span>10</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-ink-45">Interactions</span>
                <span className="text-tomato">{EDGES.length}</span>
              </div>
            </div>
            <button
              onClick={onPresent}
              className="mt-2.5 flex h-9 w-full items-center justify-center gap-2 rounded-[7px] bg-tomato text-[13px] font-semibold text-cream transition-colors hover:bg-tomato-dark"
            >
              <Play size={13} fill="currentColor" /> Present prototype
            </button>
          </Section>
        </>
      )}

      <div className="mt-auto flex items-center gap-2 px-3.5 py-3 text-[11.5px] text-ink-45">
        <TypeIcon size={12} />
        <span className="font-mono">auto saved · 14:02</span>
      </div>
    </aside>
  );
}
