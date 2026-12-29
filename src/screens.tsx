import { useEffect, useState } from "react";
import { Bell, Check, Info, MapPin, Pencil, ShieldCheck, Trash2, Utensils, X } from "lucide-react";
import salmon from "./assets/dish-salmon.jpg";
import pasta from "./assets/dish-pasta.jpg";
import saladImg from "./assets/dish-salad.jpg";
import counter from "./assets/counter.jpg";
import cover from "./assets/cover.jpg";
import { ALLERGENS, MENU, type ScreenId } from "./data";
import {
  AppBar,
  Banner,
  Button,
  Chip,
  Mark,
  Money,
  Rule,
  StatusBar,
  TabBar,
  Toggle,
  Stepper,
  cx,
  useNav,
} from "./ui";

const IMG: Record<string, string> = { salmon, pasta, salad: saladImg, counter, cover };

export const SCREEN_TITLES: Record<ScreenId, string> = {
  welcome: "Welcome & sign-in",
  home: "Today's menu",
  item: "Item detail",
  allergens: "Allergen filter",
  docket: "Docket (cart)",
  checkout: "Checkout",
  confirmed: "Order printed",
  status: "Pickup status",
  account: "Account & accessibility",
  declined: "Payment declined",
};

function Shell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("relative flex h-full w-full flex-col overflow-hidden bg-cream text-ink", className)}>
      {children}
    </div>
  );
}

/* ================================================================== 01 */
function Welcome() {
  const nav = useNav();
  return (
    <Shell>
      <div className="relative h-[340px] shrink-0 overflow-hidden">
        <img src={IMG.cover} alt="" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/0 to-cream" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream to-transparent" />
      </div>
      <div className="-mt-16 flex flex-1 flex-col px-6 pb-8">
        <div className="flex items-center gap-2.5 text-tomato">
          <Mark size={34} />
          <span className="microlabel text-ink-45">Marlowe University · Catering</span>
        </div>
        <h1 className="mt-4 font-display text-[44px] leading-[0.95] font-semibold tracking-[-0.02em]">
          Refectory
        </h1>
        <p className="mt-3 max-w-[300px] text-[15px] leading-[22px] text-ink-70">
          Order from Kitchen 2 before 11:45, collect at the pass between 12:15 and 12:30. No queue, no card —
          your meal plan does the rest.
        </p>

        <div className="mt-7 flex flex-col gap-2.5">
          <Button full label="Continue with Marlowe ID" iconKey="arrow" onTap={() => nav.enabled && nav.go("home")} />
          <Button
            full
            type="Secondary"
            label="Use a passkey instead"
            iconKey="check"
            onTap={() => nav.enabled && nav.go("home")}
          />
          <Button full type="Ghost" label="Sign in with a 6-digit PIN" icon={false} onTap={() => nav.enabled && nav.go("home")} />
        </div>

        <div className="mt-auto flex items-start gap-2 pt-6 text-[12px] leading-[17px] text-ink-45">
          <ShieldCheck size={14} className="mt-0.5 shrink-0" />
          <span>
            Three ways in, because one way never fits everyone. Your dietary profile is checked before anything
            reaches the pass.
          </span>
        </div>
      </div>
    </Shell>
  );
}

/* ================================================================== 02 */
function MenuCard({ id, onOpen }: { id: string; onOpen: () => void }) {
  const item = MENU.find((m) => m.id === id)!;
  const soldOut = item.left === 0;
  const nav = useNav();
  return (
    <button
      type="button"
      onClick={() => {
        if (!soldOut && nav.enabled) onOpen();
      }}
      className={cx(
        "hs group flex w-full gap-3.5 rounded-[14px] border border-ink/12 bg-cream p-3 text-left transition-all duration-200",
        soldOut ? "opacity-55" : "hover:border-ink/35 hover:bg-paper"
      )}
    >
      <div className="relative h-[86px] w-[86px] shrink-0 overflow-hidden rounded-[10px] bg-paper-2">
        <img src={IMG[item.img]} alt={item.name} className="h-full w-full object-cover" />
        {soldOut && (
          <span className="absolute inset-0 grid place-items-center bg-cream/70 font-mono text-[10px] font-bold tracking-[0.1em] text-ink uppercase">
            Sold out
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="truncate font-display text-[16.5px] font-semibold leading-5">{item.name}</h3>
          <Money v={item.price} className="shrink-0 text-[15px] font-medium" />
        </div>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-[17px] text-ink-45">{item.desc}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-2">
          <span className="font-mono text-[10.5px] tracking-[0.06em] text-ink-45 uppercase">{item.kcal} kcal</span>
          <span className="h-3 w-px bg-ink/20" />
          <span className={cx("font-mono text-[10.5px] tracking-[0.06em] uppercase", soldOut ? "text-tomato" : "text-kitchen")}>
            {soldOut ? "Back tomorrow" : `${item.left} left`}
          </span>
          {!soldOut && item.tags[0] && (
            <span className="ml-auto rounded-full bg-mustard/20 px-2 py-0.5 text-[10.5px] font-semibold text-[#8a5f10]">
              {item.tags[0]}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function Home() {
  const nav = useNav();
  const [day, setDay] = useState("Tue 14");
  const days = ["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17"];
  return (
    <Shell>
      <StatusBar />
      <header className="flex items-center gap-3 px-4 pb-2 pt-1">
        <div className="min-w-0 flex-1">
          <p className="microlabel text-ink-45">Good morning</p>
          <h1 className="truncate font-display text-[24px] leading-7 font-semibold">Priya, Kitchen 2 is open</h1>
        </div>
        <button className="hs relative grid h-10 w-10 place-items-center rounded-full border border-ink/15" aria-label="Notifications">
          <Bell size={17} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-tomato" />
        </button>
      </header>

      <div className="flex gap-2 overflow-x-auto px-4 py-2">
        {days.map((d) => (
          <button
            key={d}
            onClick={() => nav.enabled && setDay(d)}
            className={cx(
              "hs flex h-[52px] w-[54px] shrink-0 flex-col items-center justify-center rounded-[12px] border transition-colors",
              day === d ? "border-ink bg-ink text-cream" : "border-ink/15 text-ink-70 hover:border-ink/45"
            )}
          >
            <span className="text-[10px] uppercase tracking-[0.08em] opacity-70">{d.slice(0, 3)}</span>
            <span className="font-mono text-[15px] font-medium tabular-nums">{d.slice(4)}</span>
          </button>
        ))}
        <div className="ml-auto flex shrink-0 flex-col justify-center pl-1 text-right">
          <span className="microlabel text-ink-45">Order by</span>
          <span className="font-mono text-[15px] font-medium text-tomato tabular-nums">11:45</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto px-4 pb-3">
        <Chip label="All" selected />
        <Chip label="Under £5" />
        <Chip label="Veggie" />
        <Chip label="Allergens" onTap={() => nav.enabled && nav.go("allergens")} />
        <Chip label="High protein" />
      </div>

      <div className="flex items-center justify-between px-4 pb-2">
        <h2 className="microlabel text-ink-45">Today · 14:30 service</h2>
        <span className="font-mono text-[11px] text-kitchen">6 dishes</span>
      </div>

      <div className="noscroll flex flex-1 flex-col gap-2.5 overflow-y-auto px-4">
        <MenuCard id="salmon" onOpen={() => nav.go("item")} />
        <MenuCard id="pasta" onOpen={() => nav.go("item")} />
        <MenuCard id="salad" onOpen={() => nav.go("item")} />
        <div className="mt-1 flex items-center gap-2 rounded-[12px] border border-dashed border-ink/25 px-3.5 py-3 text-[12.5px] leading-[17px] text-ink-45">
          <Info size={15} className="shrink-0" />
          Menu for Wednesday publishes at 16:00 today. Nothing is charged until the kitchen accepts your docket.
        </div>
      </div>
      <TabBar active="Home" badge={2} />
    </Shell>
  );
}

/* ================================================================== 03 */
function ItemDetail() {
  const nav = useNav();
  const item = MENU[0];
  const [qty, setQty] = useState(1);
  return (
    <Shell>
      <div className="relative h-[248px] shrink-0 overflow-hidden">
        <img src={IMG[item.img]} alt={item.name} className="h-full w-full object-cover" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
        <button
          onClick={() => nav.enabled && nav.back()}
          aria-label="Back"
          className="hs absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 backdrop-blur"
        >
          <span className="text-[17px] leading-none">‹</span>
        </button>
        <span className="absolute right-3 top-3 rounded-full bg-cream/90 px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase">
          620 kcal
        </span>
      </div>

      <div className="noscroll flex-1 overflow-y-auto px-4 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-display text-[27px] leading-[1.08] font-semibold tracking-[-0.01em]">{item.name}</h1>
          <Money v={item.price} className="mt-1 shrink-0 text-[20px] font-medium text-tomato" />
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {item.tags.map((t) => (
            <span key={t} className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-cream">
              {t}
            </span>
          ))}
          <span className="rounded-full border border-kitchen/40 bg-kitchen/10 px-2.5 py-1 text-[11px] font-semibold text-kitchen">
            Pescatarian
          </span>
        </div>

        <p className="mt-3 text-[14.5px] leading-[21px] text-ink-70">{item.desc}. Cooked to order at Kitchen 2,
          plated at the pass on Level 1.</p>

        <div className="mt-4 rounded-[14px] border border-mustard/50 bg-mustard/[0.13] p-3.5">
          <div className="flex items-center justify-between">
            <h2 className="microlabel text-[#8a5f10]">Contains</h2>
            <button className="hs text-[12.5px] font-semibold text-[#8a5f10] underline underline-offset-2">
              Full allergen sheet
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {item.allergens.map((a) => (
              <span key={a} className="rounded-[6px] border border-[#8a5f10]/35 bg-cream/70 px-2 py-1 font-mono text-[11px] font-medium text-[#8a5f10]">
                {a}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-[12px] leading-[16px] text-[#8a5f10]/85">
            Your profile flags sesame (severe). This dish contains sesame — the kitchen will prep a clean board if
            you ask at the pass.
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="microlabel text-ink-45">Quantity</p>
            <p className="mt-0.5 text-[12.5px] text-ink-45">12 bowls left today</p>
          </div>
          <Stepper count={qty} min={qty === 1} onInc={() => setQty((q) => Math.min(12, q + 1))} onDec={() => setQty((q) => Math.max(1, q - 1))} />
        </div>
      </div>

      <div className="shrink-0 border-t border-ink/12 bg-cream px-4 pb-5 pt-3">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="microlabel text-ink-45">Total · pickup 12:15–12:30</p>
            <Money v={item.price * qty} className="text-[20px] font-semibold" />
          </div>
          <Button
            label={`Add ${qty} to docket`}
            iconKey="plus"
            onTap={() => nav.enabled && nav.go("docket")}
          />
        </div>
      </div>
    </Shell>
  );
}

/* ================================================================== 04 */
function Allergens() {
  const nav = useNav();
  const [sel, setSel] = useState<string[]>(["Peanuts", "Sesame", "Shellfish"]);
  const toggle = (a: string) => setSel((s) => (s.includes(a) ? s.filter((x) => x !== a) : [...s, a]));
  return (
    <Shell>
      <div className="absolute inset-0">
        <Home />
      </div>
      <div className="absolute inset-0 bg-[#2a251d]/60 backdrop-blur-[1px]" onClick={() => nav.enabled && nav.back()} />
      <div className="relative mt-auto flex h-[86%] flex-col rounded-t-[22px] bg-cream">
        <div className="flex justify-center pb-1 pt-2.5">
          <span className="h-1 w-10 rounded-full bg-ink/25" />
        </div>
        <div className="flex items-start gap-3 px-5 pb-3">
          <div className="flex-1">
            <h1 className="font-display text-[23px] leading-7 font-semibold">Hide dishes containing</h1>
            <p className="mt-1 text-[13px] leading-[18px] text-ink-45">
              Pre-selected from your saved dietary profile. You can change anything here.
            </p>
          </div>
          <button onClick={() => nav.enabled && nav.back()} aria-label="Close" className="hs grid h-9 w-9 place-items-center rounded-full hover:bg-ink/[0.07]">
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center justify-between border-y border-ink/10 px-5 py-2.5">
          <span className="font-mono text-[11.5px] tracking-[0.06em] uppercase text-ink-45">
            {sel.length} selected · 14 listed
          </span>
          <button
            onClick={() => nav.enabled && setSel([])}
            className="hs text-[13px] font-semibold text-tomato underline underline-offset-2"
          >
            Clear all
          </button>
        </div>

        <div className="grid flex-1 grid-cols-2 content-start gap-x-3 gap-y-0.5 overflow-hidden px-4 py-2">
          {ALLERGENS.map((a) => {
            const on = sel.includes(a);
            return (
              <button
                key={a}
                onClick={() => nav.enabled && toggle(a)}
                className={cx(
                  "hs flex h-11 items-center gap-2.5 rounded-[10px] px-2 text-left transition-colors",
                  on ? "bg-kitchen/[0.09]" : "hover:bg-ink/[0.05]"
                )}
              >
                <span
                  className={cx(
                    "grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[6px] border transition-colors",
                    on ? "border-kitchen bg-kitchen text-cream" : "border-ink/35 bg-cream"
                  )}
                >
                  {on && <Check size={14} strokeWidth={3.2} />}
                </span>
                <span className={cx("text-[14px]", on ? "font-medium text-ink" : "text-ink-70")}>{a}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 border-t border-ink/12 px-5 pb-6 pt-3.5">
          <Button type="Ghost" label="Reset" icon={false} onTap={() => nav.enabled && nav.back()} />
          <Button
            full
            label={`Show ${sel.includes("Peanuts") ? 6 : 7} dishes`}
            iconKey="check"
            onTap={() => nav.enabled && nav.go("home")}
          />
        </div>
      </div>
    </Shell>
  );
}

/* ================================================================== 05 */
interface DocketLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}
const START_LINES: DocketLine[] = [
  { id: "salmon", name: "Miso glazed salmon bowl", price: 6.4, qty: 1 },
  { id: "pasta", name: "Slow ragù pappardelle", price: 5.8, qty: 1 },
];

function Docket() {
  const nav = useNav();
  const [lines, setLines] = useState(START_LINES);
  const [undo, setUndo] = useState<DocketLine | null>(null);

  useEffect(() => {
    if (!undo) return;
    const t = setTimeout(() => setUndo(null), 6000);
    return () => clearTimeout(t);
  }, [undo]);

  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const remove = (l: DocketLine) => {
    setLines((ls) => ls.filter((x) => x.id !== l.id));
    setUndo(l);
  };
  const inc = (id: string) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty: Math.min(4, l.qty + 1) } : l)));
  const dec = (id: string) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, qty: Math.max(1, l.qty - 1) } : l)));

  return (
    <Shell>
      <StatusBar />
      <AppBar title="Your docket" right={<span className="mr-2 font-mono text-[12px] text-ink-45">{lines.length} lines</span>} />

      <div className="noscroll flex-1 overflow-y-auto px-4 pt-3">
        <div className="flex items-center justify-between pb-2.5">
          <span className="microlabel text-ink-45">Kitchen 2 · Pass B</span>
          <span className="rounded-full border border-tomato/40 bg-tomato/[0.08] px-2 py-0.5 font-mono text-[10.5px] font-bold text-tomato">
            ORDER BY 11:45
          </span>
        </div>

        <div className="relative rounded-[14px] border border-ink/15 bg-paper p-4">
          <div className="absolute left-0 right-0 top-0 h-px bg-[repeating-linear-gradient(90deg,rgba(26,23,18,.3)_0_5px,transparent_5px_10px)]" />
          <div className="flex flex-col gap-3.5">
            {lines.map((l) => (
              <div key={l.id} className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[16px] font-semibold leading-5">{l.name}</p>
                  <p className="mt-0.5 font-mono text-[11.5px] text-ink-45">
                    £{l.price.toFixed(2)} × {l.qty} = £{(l.price * l.qty).toFixed(2)}
                  </p>
                  <div className="mt-1.5">
                    <Stepper count={l.qty} min={l.qty === 1} max={l.qty === 4} onInc={() => nav.enabled && inc(l.id)} onDec={() => nav.enabled && dec(l.id)} />
                  </div>
                </div>
                <button
                  onClick={() => nav.enabled && remove(l)}
                  aria-label={`Remove ${l.name}`}
                  className="hs grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/15 text-ink-45 hover:border-tomato hover:text-tomato"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {lines.length === 0 && (
              <div className="py-8 text-center">
                <Utensils size={26} className="mx-auto text-ink/30" />
                <p className="mt-2 font-display text-[17px] font-semibold">Your docket is empty</p>
                <p className="mt-1 text-[13px] text-ink-45">Nothing is charged until you confirm.</p>
              </div>
            )}
          </div>
          <div className="mt-4">
            <Rule />
          </div>
          <div className="mt-3 flex flex-col gap-1.5 font-mono text-[13px]">
            <div className="flex justify-between text-ink-70">
              <span>Subtotal</span>
              <span className="tabular-nums">£{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-ink-70">
              <span>Pickup 12:15–12:30</span>
              <span className="tabular-nums">Included</span>
            </div>
            <div className="mt-1 flex justify-between text-[15px] font-bold text-ink">
              <span>Meal plan</span>
              <span className="tabular-nums">−£{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2 text-[12.5px] leading-[17px] text-ink-45">
          <Info size={14} className="mt-0.5 shrink-0" />
          You can edit or cancel this docket until 12:05 — after that the kitchen has already started plating.
        </div>
      </div>

      {undo && (
        <div className="absolute inset-x-4 bottom-[92px] z-10 flex items-center gap-3 rounded-[12px] bg-ink px-4 py-3 text-cream shadow-[0_8px_24px_rgba(26,23,18,.28)]">
          <span className="flex-1 text-[13.5px]">Removed “{undo.name}”</span>
          <button
            onClick={() => {
              if (!nav.enabled) return;
              setLines((ls) => [...ls, undo].sort((a, b) => START_LINES.findIndex((x) => x.id === a.id) - START_LINES.findIndex((x) => x.id === b.id)));
              setUndo(null);
            }}
            className="hs font-mono text-[12.5px] font-bold tracking-[0.08em] text-mustard uppercase"
          >
            Undo
          </button>
          <button onClick={() => setUndo(null)} aria-label="Dismiss" className="hs opacity-60">
            <X size={15} />
          </button>
        </div>
      )}

      <div className="shrink-0 border-t border-ink/12 bg-cream px-4 pb-5 pt-3">
        <Button full label="Go to payment" iconKey="arrow" onTap={() => nav.enabled && nav.go("checkout")} />
      </div>
    </Shell>
  );
}

/* ================================================================== 06 */
function Checkout() {
  const nav = useNav();
  const [pay, setPay] = useState<"plan" | "visa">("plan");
  const [slot, setSlot] = useState("12:15");
  return (
    <Shell>
      <StatusBar />
      <AppBar title="Payment" right={<span className="mr-2 font-mono text-[12px] text-ink-45">Step 2/2</span>} />

      <div className="noscroll flex-1 overflow-y-auto px-4 pt-3.5">
        <section>
          <div className="flex items-center justify-between">
            <h2 className="microlabel text-ink-45">Your docket</h2>
            <button onClick={() => nav.enabled && nav.back()} className="hs flex items-center gap-1 text-[13px] font-semibold text-tomato">
              <Pencil size={13} /> Edit
            </button>
          </div>
          <div className="mt-2 rounded-[14px] border border-ink/15 bg-paper px-4 py-3 font-mono text-[13px]">
            {START_LINES.map((l) => (
              <div key={l.id} className="flex justify-between py-1 text-ink-70">
                <span className="truncate pr-3">{l.name}</span>
                <span className="tabular-nums">£{l.price.toFixed(2)}</span>
              </div>
            ))}
            <div className="my-2">
              <Rule />
            </div>
            <div className="flex justify-between text-[15px] font-bold text-ink">
              <span>Total</span>
              <span className="tabular-nums">£12.20</span>
            </div>
          </div>
        </section>

        <section className="mt-4">
          <h2 className="microlabel text-ink-45">Pickup window</h2>
          <div className="mt-2 flex gap-2">
            {["12:15", "12:30"].map((s) => (
              <button
                key={s}
                onClick={() => nav.enabled && setSlot(s)}
                className={cx(
                  "hs flex-1 rounded-[12px] border px-3 py-2.5 text-left transition-colors",
                  slot === s ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink/50"
                )}
              >
                <span className="block font-mono text-[16px] font-medium tabular-nums">{s}</span>
                <span className={cx("text-[11.5px]", slot === s ? "text-cream/70" : "text-ink-45")}>
                  {s === "12:15" ? "Pass B · quiet" : "Pass B · busy"}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="microlabel text-ink-45">Pay with</h2>
          <div className="mt-2 flex flex-col gap-2">
            <button
              onClick={() => nav.enabled && setPay("plan")}
              className={cx(
                "hs flex items-center gap-3 rounded-[12px] border p-3 text-left transition-colors",
                pay === "plan" ? "border-kitchen bg-kitchen/[0.07]" : "border-ink/18 hover:border-ink/45"
              )}
            >
              <span className={cx("grid h-5 w-5 place-items-center rounded-full border-2", pay === "plan" ? "border-kitchen" : "border-ink/30")}>
                {pay === "plan" && <span className="h-2.5 w-2.5 rounded-full bg-kitchen" />}
              </span>
              <span className="flex-1">
                <span className="block text-[14.5px] font-semibold">Meal plan balance</span>
                <span className="block font-mono text-[12px] text-ink-45">£24.60 remaining · 20 meals/week</span>
              </span>
              <span className="font-mono text-[12px] font-bold text-kitchen">RECOMMENDED</span>
            </button>
            <button
              onClick={() => nav.enabled && setPay("visa")}
              className={cx(
                "hs flex items-center gap-3 rounded-[12px] border p-3 text-left transition-colors",
                pay === "visa" ? "border-tomato bg-tomato/[0.06]" : "border-ink/18 hover:border-ink/45"
              )}
            >
              <span className={cx("grid h-5 w-5 place-items-center rounded-full border-2", pay === "visa" ? "border-tomato" : "border-ink/30")}>
                {pay === "visa" && <span className="h-2.5 w-2.5 rounded-full bg-tomato" />}
              </span>
              <span className="flex-1">
                <span className="block text-[14.5px] font-semibold">Visa ending 4417</span>
                <span className="block font-mono text-[12px] text-ink-45">Expires 09/28 · fails in testing</span>
              </span>
            </button>
          </div>
        </section>

        <div className="mt-4 flex items-start gap-2 rounded-[12px] border border-ink/15 bg-paper px-3.5 py-3 text-[12.5px] leading-[17px] text-ink-70">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-kitchen" />
          Nothing is charged until Kitchen 2 accepts the docket. If it is refused, your order is kept and you pick
          another way to pay.
        </div>
      </div>

      <div className="shrink-0 border-t border-ink/12 bg-cream px-4 pb-5 pt-3">
        <Button
          full
          label={`Place order · £12.20`}
          iconKey="check"
          onTap={() => nav.enabled && nav.go(pay === "plan" ? "confirmed" : "declined")}
        />
        <p className="mt-2 text-center text-[11.5px] text-ink-45">
          {pay === "plan" ? "Charged to your meal plan" : "Charged to Visa ••4417 — this card is declined in testing"}
        </p>
      </div>
    </Shell>
  );
}

/* ================================================================== 07 */
function Confirmed() {
  const nav = useNav();
  const lines = [
    ["1", "Miso glazed salmon bowl", "6.40"],
    ["1", "Slow ragù pappardelle", "5.80"],
  ];
  return (
    <Shell className="bg-paper-2">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center px-5 pt-2 pb-6">
        <span className="microlabel text-kitchen">Order accepted · Kitchen 2</span>
        <h1 className="mt-1.5 text-center font-display text-[30px] leading-[1.05] font-semibold">
          Your docket printed
        </h1>

        <div className="relative mt-4 w-full max-w-[300px] rounded-[6px] border border-ink/20 bg-cream px-5 pb-5 pt-4 shadow-[0_10px_30px_rgba(26,23,18,.14)]">
          <div className="absolute -left-px -right-px top-0 h-3 bg-[radial-gradient(circle_at_6px_0,transparent_5px,var(--color-cream)_5.5px)] bg-[length:12px_12px]" />
          <div className="pt-3 text-center">
            <p className="microlabel text-ink-45">Marlowe University · Refectory</p>
            <p className="mt-1 font-mono text-[11.5px] text-ink-45">TUE 14 OCT · 11:32 · PASS B</p>
          </div>
          <div className="my-3">
            <Rule />
          </div>
          <div className="flex flex-col gap-1.5 font-mono text-[12.5px]">
            {lines.map(([q, n, p], i) => (
              <div key={n} className="print-line flex gap-3" style={{ animationDelay: `${0.25 + i * 0.18}s` }}>
                <span className="w-4 text-ink-45">{q}×</span>
                <span className="flex-1 truncate text-ink-70">{n}</span>
                <span className="tabular-nums">{p}</span>
              </div>
            ))}
            <div className="print-line flex gap-3 pt-1" style={{ animationDelay: "0.62s" }}>
              <span className="flex-1 font-bold text-ink">TOTAL</span>
              <span className="tabular-nums font-bold">12.20</span>
            </div>
          </div>
          <div className="my-3">
            <Rule />
          </div>
          <div className="print-line text-center" style={{ animationDelay: "0.8s" }}>
            <p className="microlabel text-ink-45">Pickup window</p>
            <p className="font-mono text-[17px] font-medium tabular-nums">12:15 — 12:30</p>
          </div>
          <div className="print-line relative mt-4 text-center" style={{ animationDelay: "1s" }}>
            <p className="microlabel text-ink-45">Docket code</p>
            <p className="font-display text-[52px] leading-none font-semibold tracking-[0.02em]">A-247</p>
            <span className="stamp-in absolute -right-1 top-6 rotate-[-9deg] rounded-[4px] border-[3px] border-tomato px-2 py-0.5 font-mono text-[13px] font-bold tracking-[0.14em] text-tomato opacity-90">
              PREP
            </span>
          </div>
          <div className="absolute -bottom-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rotate-45 border-b border-r border-ink/20 bg-cream" />
        </div>

        <div className="mt-6 flex w-full max-w-[300px] flex-col gap-2.5">
          <Button full label="Track my pickup" iconKey="arrow" onTap={() => nav.enabled && nav.go("status")} />
          <Button full type="Ghost" label="Back to today's menu" icon={false} onTap={() => nav.enabled && nav.go("home")} />
        </div>
      </div>
    </Shell>
  );
}

/* ================================================================== 08 */
function Status() {
  const nav = useNav();
  const steps = [
    { t: "Received", s: "11:32", done: true },
    { t: "Being plated", s: "now", done: true },
    { t: "Ready at Pass B", s: "by 12:15", done: false },
  ];
  return (
    <Shell>
      <StatusBar />
      <div className="relative h-[176px] shrink-0 overflow-hidden">
        <img src={IMG.counter} alt="Pickup pass at Kitchen 2" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/20 to-black/35" />
        <div className="absolute inset-x-4 bottom-2.5">
          <p className="microlabel text-ink-45">Live from the pass</p>
          <h1 className="font-display text-[24px] leading-7 font-semibold">Kitchen 2 · Level 1</h1>
        </div>
      </div>

      <div className="noscroll flex-1 overflow-y-auto px-4 pt-2">
        <div className="flex items-center gap-3 rounded-[14px] border border-ink/15 bg-paper p-3.5">
          <div className="flex-1">
            <p className="microlabel text-ink-45">Show this at the pass</p>
            <p className="font-display text-[38px] leading-none font-semibold tracking-[0.02em]">A-247</p>
          </div>
          <div className="text-right">
            <p className="microlabel text-ink-45">Ready in</p>
            <p className="font-mono text-[22px] font-medium text-tomato tabular-nums">12:04</p>
            <p className="font-mono text-[11px] text-ink-45">min</p>
          </div>
        </div>

        <div className="mt-4">
          <h2 className="microlabel text-ink-45">Progress</h2>
          <ol className="mt-2.5 flex flex-col">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className={cx(
                      "grid h-[18px] w-[18px] place-items-center rounded-full border-2",
                      s.done ? "border-kitchen bg-kitchen text-cream" : "border-ink/30 bg-cream"
                    )}
                  >
                    {s.done && <Check size={11} strokeWidth={4} />}
                  </span>
                  {i < steps.length - 1 && <span className={cx("w-0.5 flex-1 min-h-7", s.done ? "bg-kitchen" : "bg-ink/20")} />}
                </div>
                <div className="pb-4">
                  <p className={cx("text-[15px] font-semibold", !s.done && "text-ink-45")}>{s.t}</p>
                  <p className="font-mono text-[12px] text-ink-45">{s.s}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Banner tone="success" title="Editing is open until 12:05" body="Change quantities, swap a dish or cancel the whole docket — nothing is locked in yet." />

        <div className="mt-3 flex gap-2.5">
          <Button type="Secondary" full label="Edit order" iconKey="arrow" size="sm" onTap={() => nav.enabled && nav.go("docket")} />
          <Button type="Destructive" full label="Cancel order" icon={false} size="sm" onTap={() => nav.enabled && nav.go("home")} />
        </div>
      </div>
      <TabBar active="Orders" badge={2} />
    </Shell>
  );
}

/* ================================================================== 09 */
function Account() {
  const nav = useNav();
  const [size, setSize] = useState<"A" | "A+">("A");
  const [contrast, setContrast] = useState(false);
  const [motion, setMotion] = useState(true);
  const [alerts, setAlerts] = useState(true);
  return (
    <Shell>
      <StatusBar />
      <AppBar title="Account" />

      <div className="noscroll flex-1 overflow-y-auto px-4 pt-3.5">
        <div className="flex items-center gap-3.5">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink font-display text-[20px] font-semibold text-cream">
            PR
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-[19px] font-semibold">Priya Raghunathan</h2>
            <p className="font-mono text-[12px] text-ink-45">Marlowe ID · 20218847</p>
          </div>
          <span className="rounded-full border border-kitchen/40 bg-kitchen/10 px-2.5 py-1 text-[11px] font-semibold text-kitchen">
            20 meals
          </span>
        </div>

        <section className="mt-4">
          <h3 className="microlabel text-ink-45">Dietary profile · checked before every order</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip label="Pescatarian" selected />
            <Chip label="Sesame — severe" selected />
            <Chip label="No shellfish" selected />
            <Chip label="Halal" />
          </div>
        </section>

        <section className="mt-4 rounded-[14px] border border-ink/15 bg-paper p-3.5">
          <div className="flex items-center justify-between">
            <h3 className="microlabel text-ink-45">Accessibility</h3>
            <span className="font-mono text-[11px] text-ink-45">applies everywhere</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[14.5px] font-medium">Text size</p>
              <p className="text-[12px] text-ink-45">Scales every screen, not just this one</p>
            </div>
            <div className="flex shrink-0 rounded-full border border-ink/25 p-0.5">
              {(["A", "A+"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => nav.enabled && setSize(s)}
                  className={cx(
                    "hs h-8 w-11 rounded-full font-semibold transition-colors",
                    size === s ? "bg-ink text-cream" : "text-ink-70"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <p className={cx("mt-2 rounded-[8px] bg-cream px-3 py-2 leading-snug text-ink-70", size === "A" ? "text-[14px]" : "text-[17px]")}>
            Pickup window 12:15–12:30, Pass B
          </p>

          <div className="mt-3 flex flex-col gap-3 border-t border-ink/10 pt-3">
            {[
              { l: "High contrast", s: "Black on white, thicker rules", v: contrast, set: setContrast },
              { l: "Reduce motion", s: "Screens cross-fade instead of sliding", v: motion, set: setMotion },
              { l: "Order alerts", s: "Buzz when the docket is ready", v: alerts, set: setAlerts },
            ].map((r) => (
              <div key={r.l} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[14.5px] font-medium">{r.l}</p>
                  <p className="truncate text-[12px] text-ink-45">{r.s}</p>
                </div>
                <button onClick={() => nav.enabled && r.set(!r.v)} aria-label={r.l} className="hs shrink-0">
                  <Toggle on={r.v} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-3.5">
          <h3 className="microlabel text-ink-45">Payment</h3>
          <div className="mt-2 flex flex-col rounded-[14px] border border-ink/15 bg-cream">
            {[
              { l: "Meal plan balance", r: "£24.60" },
              { l: "Visa ending 4417", r: "Default" },
              { l: "Order history", r: "23 orders" },
            ].map((r, i) => (
              <button
                key={r.l}
                onClick={() => nav.enabled && i === 2 && nav.go("status")}
                className={cx(
                  "hs flex h-12 items-center justify-between px-3.5 text-left hover:bg-paper",
                  i > 0 && "border-t border-ink/10"
                )}
              >
                <span className="text-[14.5px]">{r.l}</span>
                <span className="flex items-center gap-1.5 font-mono text-[13px] text-ink-45">
                  {r.r} <span className="text-ink/40">›</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="mt-3.5 pb-2">
          <Button type="Destructive" full label="Sign out of this device" icon={false} size="sm" />
        </div>
      </div>
      <TabBar active="Account" badge={2} />
    </Shell>
  );
}

/* ================================================================== 10 */
function Declined() {
  const nav = useNav();
  return (
    <Shell>
      <StatusBar />
      <AppBar title="Payment" />
      <div className="noscroll flex-1 overflow-y-auto px-4 pt-3.5">
        <Banner
          tone="error"
          title="Visa ••4417 was declined"
          body="Your bank refused the £12.20 charge. Nothing was taken, and your docket is exactly as you left it."
        />

        <div className="mt-3.5 rounded-[14px] border border-ink/15 bg-paper px-4 py-3.5">
          <div className="flex items-center justify-between">
            <h2 className="microlabel text-ink-45">Preserved docket · A-247</h2>
            <button onClick={() => nav.enabled && nav.back()} className="hs text-[13px] font-semibold text-tomato underline underline-offset-2">
              Edit
            </button>
          </div>
          <div className="mt-2 flex flex-col gap-1.5 font-mono text-[13px] text-ink-70">
            <div className="flex justify-between">
              <span className="truncate pr-3">Miso glazed salmon bowl</span>
              <span className="tabular-nums">6.40</span>
            </div>
            <div className="flex justify-between">
              <span className="truncate pr-3">Slow ragù pappardelle</span>
              <span className="tabular-nums">5.80</span>
            </div>
            <div className="my-1.5">
              <Rule />
            </div>
            <div className="flex justify-between font-bold text-ink">
              <span>Still to pay</span>
              <span className="tabular-nums">£12.20</span>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-start gap-2 rounded-[12px] border border-ink/15 px-3.5 py-3 text-[12.5px] leading-[17px] text-ink-70">
          <MapPin size={15} className="mt-0.5 shrink-0 text-ink-45" />
          Pickup window 12:15–12:30 is still held for you for 8 minutes.
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <Button full label="Pay with meal plan balance" iconKey="check" onTap={() => nav.enabled && nav.go("confirmed")} />
          <Button full type="Secondary" label="Try another card" iconKey="card" onTap={() => nav.enabled && nav.back()} />
          <Button full type="Ghost" label="Keep it, pay at the pass" icon={false} onTap={() => nav.enabled && nav.go("status")} />
        </div>
      </div>
    </Shell>
  );
}

/* ------------------------------------------------------------------ */
export function ScreenView({ id }: { id: ScreenId }) {
  switch (id) {
    case "welcome":
      return <Welcome />;
    case "home":
      return <Home />;
    case "item":
      return <ItemDetail />;
    case "allergens":
      return <Allergens />;
    case "docket":
      return <Docket />;
    case "checkout":
      return <Checkout />;
    case "confirmed":
      return <Confirmed />;
    case "status":
      return <Status />;
    case "account":
      return <Account />;
    case "declined":
      return <Declined />;
    default:
      return null;
  }
}
