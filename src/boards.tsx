import { Fragment, type ReactNode } from "react";
import { ArrowRight, Diamond, Frame as FrameIcon, MousePointerClick, Play, Text as TextIcon, Type } from "lucide-react";
import salmon from "./assets/dish-salmon.jpg";
import pasta from "./assets/dish-pasta.jpg";
import saladImg from "./assets/dish-salad.jpg";
import cover from "./assets/cover.jpg";
import { EDGES, FRAMES, RULES, type FrameDef } from "./data";
import {
  Banner,
  Button,
  Chip,
  Field,
  Mark,
  Stepper,
  TabBar,
  Toggle,
  BTN_STATES,
  BTN_TYPES,
  FIELD_STATES,
  cx,
  type BtnState,
  type BtnType,
  type FieldState,
} from "./ui";

/* ---------------- instance properties (component customization) ------ */
export interface InstProps {
  button: { type: BtnType; state: BtnState; label: string; icon: boolean; iconKey: string };
  chip: { state: "Unselected" | "Selected" | "Disabled"; label: string };
  field: { state: FieldState; label: string; iconKey: string };
}

export const DEFAULT_INST: InstProps = {
  button: { type: "Primary", state: "Default", label: "Add to docket", icon: true, iconKey: "plus" },
  chip: { state: "Selected", label: "Vegetarian" },
  field: { state: "Focus", label: "Search the menu", iconKey: "search" },
};

export interface BoardCtx {
  sel: string | null;
  onSelect: (id: string) => void;
  inst: InstProps;
  setInst: (fn: (p: InstProps) => InstProps) => void;
  jumpTo: (frameId: string) => void;
  openProto: () => void;
}

function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-ink/15 pb-1.5">
      <h3 className="microlabel text-ink-45">{children}</h3>
      {right}
    </div>
  );
}

/* ================================================================= COVER */
function CoverBoard({ ctx }: { ctx: BoardCtx; frame: FrameDef }) {
  return (
    <div className="grain relative flex h-full w-full overflow-hidden bg-cream">
      <div className="relative z-10 flex w-[54%] flex-col p-12">
        <div className="flex items-center gap-2.5 text-tomato">
          <Mark size={30} />
          <span className="microlabel text-ink-45">Marlowe University · Catering Services</span>
        </div>

        <h1 className="mt-auto font-display text-[104px] leading-[0.86] font-semibold tracking-[-0.035em]">
          Refectory
        </h1>
        <p className="mt-5 max-w-[440px] font-display text-[24px] leading-[1.25] text-ink-70 italic">
          Pre-order, skip the queue, collect at the pass — a mobile ordering service for 4,200 students.
        </p>

        <div className="mt-9 grid grid-cols-3 gap-x-6 gap-y-4 border-t border-ink/20 pt-5 font-mono text-[12px]">
          {[
            ["Deliverable", "UI / UX design file"],
            ["Screens", "10 mobile · 1 web"],
            ["Components", "8 sets · 38 variants"],
            ["Grid", "4 col · 16 / 8 (mobile)"],
            ["Prototype", "13 interactions"],
            ["Date", "14 October 2026"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="microlabel text-ink-45">{k}</dt>
              <dd className="mt-1 text-ink">{v}</dd>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <p className="microlabel text-ink-45">Five concepts, demonstrated in this file</p>
          <ol className="mt-2.5 flex flex-wrap gap-1.5">
            {["Layout grids", "Auto layout", "Components & properties", "Prototype", "Schneiderman ×8"].map((c, i) => (
              <li
                key={c}
                className="flex items-center gap-1.5 rounded-full border border-ink/25 px-3 py-1.5 text-[12.5px] font-medium"
              >
                <span className="font-mono text-[11px] text-tomato">0{i + 1}</span>
                {c}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative w-[46%]">
        <img src={cover} alt="Tray on a canteen table" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/10 to-transparent" />
        <div className="absolute inset-0 bg-tomato/10 mix-blend-multiply" />
      </div>

      <button
        onClick={() => ctx.openProto()}
        className="hs absolute bottom-10 right-10 z-20 flex items-center gap-2.5 rounded-full bg-ink px-5 py-3.5 text-cream shadow-[0_12px_30px_-12px_rgba(26,23,18,.7)] transition-transform hover:-translate-y-0.5"
      >
        <Play size={15} fill="currentColor" />
        <span className="text-[14px] font-semibold">Present the prototype</span>
      </button>
    </div>
  );
}

/* ============================================================== GRIDS */
function SpecBoard() {
  const spaces = [4, 8, 12, 16, 24, 32, 48, 64];
  const scale = [
    ["Display", "44 / 44", "font-display font-semibold", "text-[44px] leading-none"],
    ["H1", "27 / 32", "font-display font-semibold", "text-[27px] leading-8"],
    ["H2", "19 / 24", "font-display font-semibold", "text-[19px] leading-6"],
    ["Body", "15 / 22", "", "text-[15px] leading-[22px]"],
    ["Small", "13 / 18", "", "text-[13px] leading-[18px]"],
    ["Mono micro", "10 / 14", "font-mono uppercase tracking-[0.12em]", "font-mono text-[10px] tracking-[0.12em] uppercase"],
  ];
  return (
    <div className="flex h-full w-full flex-col gap-5 overflow-hidden bg-cream p-7">
      <div>
        <SectionTitle right={<span className="font-mono text-[11px] text-tomato">base 4px</span>}>Spacing tokens</SectionTitle>
        <div className="mt-3 flex flex-col gap-2">
          {spaces.map((s) => (
            <div key={s} className="flex items-center gap-3">
              <span className="w-10 shrink-0 font-mono text-[11.5px] text-ink-45 tabular-nums">{s}</span>
              <span className="h-4 bg-tomato/85" style={{ width: s * 3 }} />
              <span className="font-mono text-[11px] text-ink-45">
                {s === 8 ? "gap default" : s === 16 ? "screen margin" : s === 24 ? "section gap" : "\u00a0"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Type scale · Fraunces + Archivo + JetBrains Mono</SectionTitle>
        <div className="mt-2 flex flex-col">
          {scale.map(([n, spec, cls, size]) => (
            <div key={n} className="flex items-baseline gap-4 border-b border-ink/10 py-2">
              <span className="microlabel w-[86px] shrink-0 text-ink-45">{n}</span>
              <span className={cx("flex-1 truncate", cls, size)}>Collect at the pass</span>
              <span className="font-mono text-[11px] text-ink-45 tabular-nums">{spec}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle>Palette</SectionTitle>
        <div className="mt-3 grid grid-cols-4 gap-2.5">
          {[
            ["Ink", "#1A1712", "bg-ink"],
            ["Cream", "#FBF7EF", "bg-cream border border-ink/20"],
            ["Tomato", "#D8452A", "bg-tomato"],
            ["Kitchen", "#1F4D3D", "bg-kitchen"],
            ["Mustard", "#E0A63A", "bg-mustard"],
            ["Paper", "#F2EDE3", "bg-paper-2 border border-ink/15"],
            ["Rule", "#C9C1B2", "bg-rule"],
            ["Canvas", "#D8D1C2", "bg-canvas border border-ink/15"],
          ].map(([n, hex, cls]) => (
            <div key={n}>
              <div className={cx("h-11 rounded-[6px]", cls)} />
              <p className="mt-1.5 text-[12px] font-semibold">{n}</p>
              <p className="font-mono text-[10.5px] text-ink-45">{hex}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <SectionTitle>Radius · border</SectionTitle>
        <div className="mt-3 flex items-end gap-4">
          {[
            ["6", "rounded-[6px]"],
            ["10", "rounded-[10px]"],
            ["14", "rounded-[14px]"],
            ["22", "rounded-[22px]"],
            ["full", "rounded-full"],
          ].map(([r, cls]) => (
            <div key={r} className="text-center">
              <div className={cx("h-12 w-14 border border-ink/35 bg-paper-2", cls)} />
              <p className="mt-1.5 font-mono text-[11px] text-ink-45">{r}</p>
            </div>
          ))}
          <p className="ml-auto max-w-[150px] text-[12px] leading-[17px] text-ink-45">
            Hairline 1px rules replace drop shadows everywhere in the app UI.
          </p>
        </div>
      </div>
    </div>
  );
}

function DesktopBoard() {
  const dishes = [
    { n: "Miso glazed salmon bowl", p: "£6.40", k: "620 kcal", img: salmon },
    { n: "Slow ragù pappardelle", p: "£5.80", k: "710 kcal", img: pasta },
    { n: "Charred broccoli & feta", p: "£4.90", k: "430 kcal", img: saladImg },
  ];
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-cream">
      <header className="relative z-10 flex h-[68px] shrink-0 items-center gap-8 border-b border-ink/15 px-10">
        <div className="flex items-center gap-2.5 text-tomato">
          <Mark size={26} />
          <span className="font-display text-[19px] font-semibold text-ink">Refectory</span>
        </div>
        <nav className="flex gap-6 text-[14px] text-ink-70">
          {["Today's menu", "Weekly board", "Allergens", "Your docket"].map((l, i) => (
            <span key={l} className={cx("cursor-default", i === 1 && "font-semibold text-ink underline decoration-tomato decoration-2 underline-offset-[6px]")}>
              {l}
            </span>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <span className="font-mono text-[12.5px] text-ink-45">Balance £24.60</span>
          <span className="rounded-full bg-tomato px-4 py-2 text-[13.5px] font-semibold text-cream">Order for 12:15</span>
        </div>
      </header>

      <div className="relative z-10 flex flex-1 gap-10 px-10 pt-9">
        <div className="w-[420px] shrink-0">
          <p className="microlabel text-tomato">Week 7 · 13 – 17 October</p>
          <h1 className="mt-3 font-display text-[56px] leading-[0.94] font-semibold tracking-[-0.03em]">
            The weekly board
          </h1>
          <p className="mt-4 text-[15.5px] leading-[23px] text-ink-70">
            Everything Kitchen 2 is plating this week, with the 14 statutory allergens printed against every dish.
            Numbers update live as portions run down.
          </p>
          <div className="mt-6 flex gap-2">
            <Chip label="All" selected />
            <Chip label="Veggie" />
            <Chip label="Under £5" />
            <Chip label="Allergens" />
          </div>
          <div className="mt-6 border-t border-ink/15 pt-4 font-mono text-[12.5px] text-ink-70">
            <div className="flex justify-between py-1">
              <span>Service window</span>
              <span className="tabular-nums">11:45 – 14:30</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Dishes today</span>
              <span className="tabular-nums">6 (1 sold out)</span>
            </div>
            <div className="flex justify-between py-1">
              <span>Pre-orders in</span>
              <span className="tabular-nums">184</span>
            </div>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-3 gap-5">
          {dishes.map((d, i) => (
            <article key={d.n} className="flex flex-col border border-ink/15 bg-cream">
              <div className="relative h-[168px] overflow-hidden">
                <img src={d.img} alt={d.n} className="h-full w-full object-cover" />
                {i === 2 && (
                  <span className="absolute inset-0 grid place-items-center bg-cream/75 font-mono text-[12px] font-bold tracking-[0.12em] text-tomato uppercase">
                    Sold out today
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-[19px] font-semibold leading-6">{d.n}</h2>
                  <span className="font-mono text-[15px] tabular-nums">{d.p}</span>
                </div>
                <p className="mt-1.5 font-mono text-[11.5px] text-ink-45">{d.k}</p>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                  {["Gluten", "Milk", "Egg"].map((a) => (
                    <span key={a} className="rounded-[5px] border border-mustard/60 bg-mustard/15 px-1.5 py-0.5 font-mono text-[10.5px] text-[#8a5f10]">
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="relative z-10 flex h-[54px] shrink-0 items-center justify-between border-t border-ink/15 px-10 font-mono text-[11.5px] text-ink-45">
        <span>Marlowe University · Refectory · Level 1, Kitchen 2</span>
        <span>12 columns · 40 margin · 20 gutter · 8px rhythm</span>
      </footer>
    </div>
  );
}

/* ========================================================== COMPONENTS */
function VariantMatrix() {
  return (
    <div className="grid grid-cols-[76px_repeat(4,minmax(0,1fr))] gap-x-4 gap-y-3">
      <div />
      {BTN_STATES.map((s) => (
        <div key={s} className="microlabel text-center text-ink-45">
          {s}
        </div>
      ))}
      {BTN_TYPES.map((t) => (
        <Fragment key={t}>
          <div className="microlabel flex items-center justify-end pr-1 text-ink-45">
            {t}
          </div>
          {BTN_STATES.map((s) => (
            <div key={t + s} className="flex justify-center">
              <Button type={t} state={s} label={s === "Loading" ? "Adding…" : "Add"} size="sm" icon iconKey="plus" />
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function ComponentsBoard({ ctx, frame }: { ctx: BoardCtx; frame: FrameDef }) {
  const i = ctx.inst;

  if (frame.id === "c-button") {
    return (
      <div className="flex h-full w-full flex-col gap-5 bg-paper p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-tomato">
              <Diamond size={15} fill="currentColor" />
              <h2 className="font-display text-[24px] font-semibold leading-7">Button</h2>
            </div>
            <p className="mt-1 font-mono text-[12px] text-ink-45">
              Component set · 4 types × 4 states = 16 variants
            </p>
          </div>
          <div className="max-w-[300px] rounded-[10px] border border-tomato/40 bg-tomato/[0.06] p-3 text-[12.5px] leading-[17px] text-ink-70">
            <span className="font-semibold text-tomato">Instance properties →</span> label (text), icon (boolean) and
            the leading icon (instance swap) sit outside the variant axes. Select the live instance on the right.
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">Type × State</span>}>
            Variant axes
          </SectionTitle>
          <VariantMatrix />
        </div>

        <div className="mt-auto grid grid-cols-3 gap-4 border-t border-ink/15 pt-4">
          {[
            ["Default", "resting · 44px tall"],
            ["Pressed", "−1px translate, brightness 88%"],
            ["Disabled", "40% opacity, pointer-events off"],
            ["Loading", "spinner replaces icon, aria-busy"],
            ["Hover", "primary darkens to #B23519"],
            ["Focus", "2px ink ring, 2px offset"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline gap-2">
              <span className="microlabel shrink-0 text-tomato">{k}</span>
              <span className="text-[12.5px] leading-[17px] text-ink-70">{v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (frame.id === "c-controls") {
    return (
      <div className="flex h-full w-full flex-col gap-4 overflow-hidden bg-paper p-7">
        <div className="flex items-center gap-2 text-tomato">
          <Diamond size={15} fill="currentColor" />
          <h2 className="font-display text-[22px] font-semibold">Input & feedback</h2>
        </div>

        <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">4 variants</span>}>Text field</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          {FIELD_STATES.map((s) => (
            <div key={s}>
              <Field label={s} state={s} value={s === "Error" ? "£12.20" : "Priya Raghunathan"} placeholder="Type here" />
            </div>
          ))}
        </div>

        <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">2 + bool</span>}>Toggle</SectionTitle>
        <div className="flex gap-8">
          <div className="flex items-center gap-3">
            <Toggle on />
            <span className="font-mono text-[12px] text-ink-45">Value = On</span>
          </div>
          <div className="flex items-center gap-3">
            <Toggle />
            <span className="font-mono text-[12px] text-ink-45">Value = Off</span>
          </div>
          <div className="flex items-center gap-3 opacity-40">
            <Toggle on disabled />
            <span className="font-mono text-[12px] text-ink-45">Disabled = true</span>
          </div>
        </div>

        <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">min 1 · max stock</span>}>Quantity stepper</SectionTitle>
        <div className="flex gap-6">
          <Stepper count={1} min />
          <Stepper count={2} />
          <Stepper count={4} max />
        </div>

        <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">Tone</span>}>Status banner</SectionTitle>
        <div className="flex flex-col gap-2">
          <Banner tone="success" title="Docket accepted" body="Kitchen 2 has started plating." />
          <Banner tone="error" title="Visa ••4417 declined" body="Nothing was taken. Your order is kept." />
        </div>
      </div>
    );
  }

  if (frame.id === "c-tabbar") {
    return (
      <div className="flex h-full w-full gap-8 bg-paper p-7">
        <div className="flex flex-1 flex-col">
          <div className="flex items-center gap-2 text-tomato">
            <Diamond size={15} fill="currentColor" />
            <h2 className="font-display text-[20px] font-semibold">Tab bar</h2>
          </div>
          <p className="mt-1 font-mono text-[12px] text-ink-45">Active = Home / Orders / Account</p>
          <div className="mt-4 flex flex-col gap-4">
            {(["Home", "Orders", "Account"] as const).map((a) => (
              <div key={a} className="overflow-hidden rounded-[14px] border border-ink/15 bg-cream">
                <TabBar active={a} badge={a === "Account" ? 0 : 2} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-[380px] shrink-0 flex-col">
          <div className="flex items-center gap-2 text-tomato">
            <Diamond size={15} fill="currentColor" />
            <h2 className="font-display text-[20px] font-semibold">Docket row</h2>
          </div>
          <p className="mt-1 font-mono text-[12px] text-ink-45">State = Default / Editing / Removed</p>
          <div className="mt-4 flex flex-col gap-2.5">
            <div className="flex items-center gap-3 rounded-[12px] border border-ink/15 bg-cream p-3">
              <span className="flex-1 font-display text-[15px] font-semibold">Miso glazed salmon bowl</span>
              <span className="font-mono text-[13px] tabular-nums">£6.40</span>
              <Stepper count={1} min />
            </div>
            <div className="flex items-center gap-3 rounded-[12px] border border-ink bg-cream p-3 shadow-[0_0_0_3px_rgba(26,23,18,.08)]">
              <span className="flex-1 font-display text-[15px] font-semibold">Slow ragù pappardelle</span>
              <span className="font-mono text-[13px] tabular-nums line-through decoration-tomato">£5.80</span>
              <span className="font-mono text-[11px] font-bold text-tomato">UNDO</span>
            </div>
            <div className="flex items-center gap-3 rounded-[12px] border border-dashed border-ink/30 bg-paper-2 p-3 opacity-70">
              <span className="flex-1 font-display text-[15px] font-semibold line-through">Charred broccoli & feta</span>
              <span className="font-mono text-[13px] tabular-nums line-through">£4.90</span>
              <span className="font-mono text-[11px] text-ink-45">GONE</span>
            </div>
          </div>
          <p className="mt-4 border-t border-ink/15 pt-3 text-[12.5px] leading-[17px] text-ink-45">
            A removed row keeps its place for 6 seconds so the action can be reversed without re-finding the dish.
          </p>
        </div>
      </div>
    );
  }

  /* c-live — the editable instance */
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        ctx.onSelect("inst:button");
      }}
      className="flex h-full w-full cursor-pointer flex-col gap-5 bg-paper p-7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-tomato">
            <Diamond size={15} fill="currentColor" />
            <h2 className="font-display text-[22px] font-semibold">Live instances</h2>
          </div>
          <p className="mt-1 font-mono text-[12px] text-ink-45">Properties are edited in the right-hand panel</p>
        </div>
        <span className="rounded-full bg-tomato px-3 py-1.5 font-mono text-[10.5px] font-bold tracking-[0.1em] text-cream uppercase">
          Selected
        </span>
      </div>

      <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">inst · 01</span>}>Button instance</SectionTitle>
      <div
        onClick={(e) => {
          e.stopPropagation();
          ctx.onSelect("inst:button");
        }}
        className={cx(
          "flex cursor-pointer items-center gap-4 rounded-[12px] border p-4 transition-colors",
          ctx.sel === "inst:button" ? "border-tomato bg-tomato/[0.05]" : "border-ink/15 bg-cream hover:border-ink/40"
        )}
      >
        <Button type={i.button.type} state={i.button.state} label={i.button.label} icon={i.button.icon} iconKey={i.button.iconKey} />
        <span className="font-mono text-[11.5px] leading-4 text-ink-45">
          Type = {i.button.type}
          <br />
          State = {i.button.state}
          <br />
          Icon = {i.button.icon ? "true" : "false"}
        </span>
      </div>

      <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">inst · 02</span>}>Chip instance</SectionTitle>
      <div
        onClick={(e) => {
          e.stopPropagation();
          ctx.onSelect("inst:chip");
        }}
        className={cx(
          "flex cursor-pointer items-center gap-4 rounded-[12px] border p-4 transition-colors",
          ctx.sel === "inst:chip" ? "border-tomato bg-tomato/[0.05]" : "border-ink/15 bg-cream hover:border-ink/40"
        )}
      >
        <Chip label={i.chip.label} selected={i.chip.state === "Selected"} disabled={i.chip.state === "Disabled"} />
        <span className="font-mono text-[11.5px] text-ink-45">State = {i.chip.state}</span>
      </div>

      <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">inst · 03</span>}>Text field instance</SectionTitle>
      <div
        onClick={(e) => {
          e.stopPropagation();
          ctx.onSelect("inst:field");
        }}
        className={cx(
          "cursor-pointer rounded-[12px] border p-4 transition-colors",
          ctx.sel === "inst:field" ? "border-tomato bg-tomato/[0.05]" : "border-ink/15 bg-cream hover:border-ink/40"
        )}
      >
        <Field label={i.field.label} state={i.field.state} value="Sesame" iconKey={i.field.iconKey} />
      </div>
    </div>
  );
}

/* ============================================================ PROTOTYPE */
function PrototypeBoard({ ctx, frame }: { ctx: BoardCtx; frame: FrameDef }) {
  if (frame.id === "p-notes") {
    const t = [
      ["Push · left", "240ms", "cubic-bezier(.2,0,0,1)", "drill into a detail screen"],
      ["Pop · right", "240ms", "cubic-bezier(.2,0,0,1)", "back, state preserved"],
      ["Move in · bottom", "280ms", "cubic-bezier(.2,0,0,1)", "filter sheet overlay"],
      ["Dissolve", "160ms", "linear", "tab switches, errors"],
    ];
    return (
      <div className="flex h-full w-full flex-col gap-4 bg-paper p-7">
        <div className="flex items-center gap-2 text-tomato">
          <MousePointerClick size={16} />
          <h2 className="font-display text-[22px] font-semibold">Transitions</h2>
        </div>
        <div className="flex flex-col gap-3">
          {t.map(([n, d, e, w]) => (
            <div key={n} className="rounded-[12px] border border-ink/15 bg-cream p-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-[14.5px] font-semibold">{n}</span>
                <span className="font-mono text-[12.5px] text-tomato tabular-nums">{d}</span>
              </div>
              <p className="mt-1 font-mono text-[11.5px] text-ink-45">{e}</p>
              <p className="mt-1.5 text-[12.5px] text-ink-70">{w}</p>
            </div>
          ))}
        </div>

        <SectionTitle>States covered in the file</SectionTitle>
        <div className="flex flex-wrap gap-1.5">
          {["Default", "Pressed", "Hover", "Focus", "Disabled", "Loading", "Error", "Empty", "Sold out", "Success", "Undo"].map(
            (s) => (
              <span key={s} className="rounded-full border border-ink/25 bg-cream px-2.5 py-1 font-mono text-[11.5px] text-ink-70">
                {s}
              </span>
            )
          )}
        </div>

        <p className="mt-auto border-t border-ink/15 pt-3 text-[12.5px] leading-[17px] text-ink-45">
          Every screen is reachable in the player. Hotspots are outlined on hover; turn on “show hotspots” to see
          all of them at once.
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full gap-8 bg-paper p-8">
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-tomato">
              <Play size={16} fill="currentColor" />
              <h2 className="font-display text-[30px] leading-none font-semibold">Order-to-pass flow</h2>
            </div>
            <p className="mt-2 font-mono text-[12.5px] text-ink-45">
              Flow starting point · 01 Welcome & sign-in — 13 interactions · 10 screens
            </p>
          </div>
          <button
            onClick={() => ctx.openProto()}
            className="flex shrink-0 items-center gap-2.5 rounded-full bg-tomato px-5 py-3.5 text-cream transition-transform hover:-translate-y-0.5"
          >
            <Play size={15} fill="currentColor" />
            <span className="text-[14px] font-semibold">Present</span>
          </button>
        </div>

        <div className="mt-6">
          <SectionTitle right={<span className="font-mono text-[11px] text-ink-45">from → to</span>}>Interaction spec</SectionTitle>
          <div className="mt-1 flex flex-col">
            {EDGES.map((e, idx) => {
              const from = FRAMES.find((f) => f.id === e.from);
              const to = FRAMES.find((f) => f.id === e.to);
              return (
                <div key={idx} className="flex items-center gap-3 border-b border-ink/10 py-2 text-[13px]">
                  <span className="w-[112px] shrink-0 truncate font-semibold">{from?.title.replace(/^\d+ · /, "")}</span>
                  <ArrowRight size={13} className="shrink-0 text-tomato" />
                  <span className="w-[190px] shrink-0 truncate text-ink-70">{e.trigger}</span>
                  <span className="flex-1 truncate font-mono text-[11.5px] text-ink-45">{e.transition}</span>
                  <span className="w-[104px] shrink-0 truncate text-right font-semibold">{to?.title.replace(/^\d+ · /, "")}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="w-[300px] shrink-0">
        <SectionTitle>How to present</SectionTitle>
        <ol className="mt-3 flex flex-col gap-3">
          {[
            "Hit Present (top right of the editor, or here).",
            "Tap through: sign in → dish → docket → payment.",
            "Choose Visa ••4417 to see the error path.",
            "Open the docket, remove a line, then Undo.",
            "Escape closes the player and returns the canvas.",
          ].map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink font-mono text-[11px] font-bold text-cream">
                {i + 1}
              </span>
              <span className="text-[13.5px] leading-[19px] text-ink-70">{s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-[12px] border border-dashed border-ink/30 p-4">
          <p className="microlabel text-ink-45">Backwards-safe</p>
          <p className="mt-1.5 text-[13px] leading-[18px] text-ink-70">
            Every push has a matching pop, overlays close explicitly, and no action in the flow is irreversible.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================================================================ RULES */
function RuleTicket({ ctx, frame, n }: { ctx: BoardCtx; frame: FrameDef; n: number }) {
  const r = RULES[n];
  return (
    <div className="flex h-full w-full flex-col bg-cream">
      <div className="perf-top h-3 w-full shrink-0 bg-canvas" />
      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="flex items-start justify-between">
          <span className="font-display text-[52px] leading-[0.8] font-semibold text-tomato">{r.n}</span>
          <span className="microlabel mt-1 text-ink-45">Golden rule</span>
        </div>
        <h2 className="mt-3 font-display text-[23px] leading-[1.1] font-semibold">{r.title}</h2>
        <p className="mt-2.5 border-y border-ink/15 py-2.5 text-[13.5px] leading-[19px] font-medium text-tomato">
          {r.applied}
        </p>
        <p className="mt-2.5 text-[13px] leading-[19px] text-ink-70">{r.detail}</p>

        <div className="mt-auto pt-4">
          <p className="microlabel text-ink-45">See it in the file</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {r.evidence.map((id) => {
              const f = FRAMES.find((x) => x.id === id);
              return (
                <button
                  key={id}
                  onClick={(e) => {
                    e.stopPropagation();
                    ctx.jumpTo(id);
                  }}
                  className="hs flex items-center gap-1.5 rounded-full border border-ink/30 bg-paper-2 px-2.5 py-1.5 text-[11.5px] font-medium transition-colors hover:border-tomato hover:text-tomato"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
                  {f?.title.replace(/^\d+ · /, "") ?? id}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="flex h-8 shrink-0 items-center justify-between border-t border-dashed border-ink/30 px-5 font-mono text-[10.5px] text-ink-45">
        <span>REFECTORY · 05</span>
        <span>{frame.id.toUpperCase()}</span>
      </div>
    </div>
  );
}

/* ================================================================ ENTRY */
export function BoardBody({ frame, ctx }: { frame: FrameDef; ctx: BoardCtx }) {
  if (frame.kind === "cover") return <CoverBoard ctx={ctx} frame={frame} />;
  if (frame.kind === "ticket")
    return <RuleTicket ctx={ctx} frame={frame} n={parseInt(frame.id.split("-")[1], 10) - 1} />;
  if (frame.kind === "desktop") return <DesktopBoard />;

  switch (frame.id) {
    case "g-spec":
      return <SpecBoard />;
    case "c-button":
    case "c-controls":
    case "c-tabbar":
    case "c-live":
      return <ComponentsBoard ctx={ctx} frame={frame} />;
    case "p-flow":
    case "p-notes":
      return <PrototypeBoard ctx={ctx} frame={frame} />;
    default:
      return null;
  }
}

export const LAYER_ICONS = [FrameIcon, TextIcon, Type, Diamond];
