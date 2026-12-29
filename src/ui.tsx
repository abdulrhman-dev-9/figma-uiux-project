import { createContext, useContext, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  ChevronRight,
  CreditCard,
  Minus,
  Plus,
  Search,
  X,
  AlertTriangle,
  Info,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ScreenId } from "./data";

/* ------------------------------------------------------------------ */
/*  Navigation context — inert on canvas, live inside the prototype    */
/* ------------------------------------------------------------------ */
export interface NavApi {
  go: (s: ScreenId) => void;
  back: () => void;
  enabled: boolean;
}
export const NavCtx = createContext<NavApi>({ go: () => {}, back: () => {}, enabled: false });
export const useNav = () => useContext(NavCtx);

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ------------------------------------------------------------------ */
/*  Icon swap registry (instance-swap property)                        */
/* ------------------------------------------------------------------ */
export const ICONS: Record<string, LucideIcon> = {
  plus: Plus,
  arrow: ArrowRight,
  check: Check,
  search: Search,
  card: CreditCard,
  bowl: ChevronRight,
  back: ArrowLeft,
};

export function Mark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="currentColor" opacity="0.08" />
      <path d="M5 17.5h22a11 11 0 0 1-22 0Z" fill="currentColor" />
      <rect x="4" y="24.5" width="24" height="2.4" rx="1.2" fill="currentColor" />
      <path d="M12 6.5c0 2 1.8 2.2 1.8 4.2M18.4 5.5c0 2.4 2 2.6 2 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Button — 4 types × 4 states, text + boolean + instance-swap props  */
/* ------------------------------------------------------------------ */
export type BtnType = "Primary" | "Secondary" | "Ghost" | "Destructive";
export type BtnState = "Default" | "Pressed" | "Disabled" | "Loading";

export const BTN_TYPES: BtnType[] = ["Primary", "Secondary", "Ghost", "Destructive"];
export const BTN_STATES: BtnState[] = ["Default", "Pressed", "Disabled", "Loading"];

const btnBase =
  "relative inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold tracking-[0.01em] transition-all duration-200 ease-[cubic-bezier(.2,0,0,1)] select-none";

const btnType: Record<BtnType, string> = {
  Primary: "bg-tomato text-cream hover:bg-tomato-dark shadow-[inset_0_-2px_0_rgba(0,0,0,.18)]",
  Secondary: "bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-ink/[0.04]",
  Ghost: "bg-transparent text-ink-70 hover:text-ink hover:bg-ink/[0.06]",
  Destructive: "bg-transparent text-tomato border border-tomato/50 hover:bg-tomato/[0.07]",
};

const btnSize = { md: "h-12 px-5 text-[15px]", sm: "h-9 px-3.5 text-[13px]" };

export function Button({
  type = "Primary",
  state = "Default",
  label = "Continue",
  icon = true,
  iconKey = "arrow",
  full = false,
  size = "md",
  onTap,
  className = "",
}: {
  type?: BtnType;
  state?: BtnState;
  label?: string;
  icon?: boolean;
  iconKey?: string;
  full?: boolean;
  size?: "md" | "sm";
  onTap?: () => void;
  className?: string;
}) {
  const Icon = ICONS[iconKey] ?? ArrowRight;
  const disabled = state === "Disabled";
  const loading = state === "Loading";
  const pressed = state === "Pressed";
  return (
    <button
      type="button"
      disabled={disabled || loading}
      onClick={onTap}
      aria-busy={loading || undefined}
      className={cx(
        btnBase,
        btnType[type],
        btnSize[size],
        full && "w-full",
        disabled && "opacity-40 pointer-events-none",
        loading && "pointer-events-none",
        pressed && "brightness-[0.88] translate-y-[1px] shadow-none",
        className
      )}
    >
      {loading ? (
        <Loader2 size={16} className="spin" />
      ) : (
        icon && <Icon size={size === "sm" ? 15 : 17} strokeWidth={2.2} />
      )}
      <span>{label}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Chip / filter                                                      */
/* ------------------------------------------------------------------ */
export function Chip({
  label,
  selected = false,
  disabled = false,
  onTap,
  className = "",
}: {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onTap?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onTap}
      className={cx(
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-medium transition-all duration-200",
        selected
          ? "border-ink bg-ink text-cream"
          : "border-ink/25 bg-transparent text-ink-70 hover:border-ink/60 hover:text-ink",
        disabled && "opacity-40 pointer-events-none",
        className
      )}
    >
      {selected && <Check size={13} strokeWidth={3} />}
      {label}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Text field — 4 states, labels outside (memory load rule)           */
/* ------------------------------------------------------------------ */
export type FieldState = "Default" | "Focus" | "Filled" | "Error";
export const FIELD_STATES: FieldState[] = ["Default", "Focus", "Filled", "Error"];

export function Field({
  label,
  value = "",
  placeholder = "Type here",
  state = "Default",
  iconKey = "search",
  hint,
  className = "",
}: {
  label: string;
  value?: string;
  placeholder?: string;
  state?: FieldState;
  iconKey?: string;
  hint?: string;
  className?: string;
}) {
  const Icon = ICONS[iconKey] ?? Search;
  const showValue = state === "Filled" || state === "Error";
  return (
    <div className={cx("w-full", className)}>
      <label className="microlabel block text-ink-45 mb-1.5">{label}</label>
      <div
        className={cx(
          "flex h-12 items-center gap-2.5 rounded-[10px] border bg-cream px-3.5 transition-all duration-200",
          state === "Focus" && "border-ink ring-2 ring-ink/15",
          state === "Error" && "border-tomato ring-2 ring-tomato/20",
          (state === "Default" || state === "Filled") && "border-ink/25"
        )}
      >
        <Icon size={16} className={state === "Error" ? "text-tomato" : "text-ink-45"} />
        <span className={cx("text-[15px]", showValue ? "text-ink" : "text-ink-45")}>
          {showValue ? value : placeholder}
        </span>
        {state === "Focus" && <span className="ml-auto h-4 w-px bg-ink pulse-dot" />}
        {state === "Error" && <X size={15} className="ml-auto text-tomato" />}
      </div>
      {(hint || state === "Error") && (
        <p className={cx("mt-1.5 text-[12px] leading-4", state === "Error" ? "text-tomato" : "text-ink-45")}>
          {state === "Error" ? "That card was declined — try another one." : hint}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Toggle, stepper, banner                                            */
/* ------------------------------------------------------------------ */
export function Toggle({ on = false, disabled = false }: { on?: boolean; disabled?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex h-6 w-11 shrink-0 items-center rounded-full p-[3px] transition-colors duration-200",
        on ? "bg-kitchen" : "bg-ink/25",
        disabled && "opacity-40"
      )}
    >
      <span
        className={cx(
          "h-[18px] w-[18px] rounded-full bg-cream shadow transition-transform duration-200",
          on && "translate-x-5"
        )}
      />
    </span>
  );
}

export function Stepper({
  count = 1,
  min = false,
  max = false,
  onInc,
  onDec,
}: {
  count?: number;
  min?: boolean;
  max?: boolean;
  onInc?: () => void;
  onDec?: () => void;
}) {
  return (
    <div className="inline-flex h-10 items-center rounded-full border border-ink/25">
      <button
        type="button"
        onClick={onDec}
        className={cx("grid h-10 w-10 place-items-center rounded-full", min ? "text-ink/25" : "text-ink hover:bg-ink/[0.06]")}
        aria-label="Decrease"
      >
        <Minus size={15} strokeWidth={2.5} />
      </button>
      <span className="w-6 text-center font-mono text-[15px] font-medium tabular-nums">{count}</span>
      <button
        type="button"
        onClick={onInc}
        className={cx("grid h-10 w-10 place-items-center rounded-full", max ? "text-ink/25" : "text-ink hover:bg-ink/[0.06]")}
        aria-label="Increase"
      >
        <Plus size={15} strokeWidth={2.5} />
      </button>
    </div>
  );
}

export type BannerTone = "info" | "success" | "warning" | "error";
const bannerMap: Record<BannerTone, { icon: LucideIcon; cls: string }> = {
  info: { icon: Info, cls: "border-blueprint/35 bg-blueprint/[0.07] text-blueprint" },
  success: { icon: CheckCircle2, cls: "border-kitchen/35 bg-kitchen/[0.08] text-kitchen" },
  warning: { icon: AlertTriangle, cls: "border-mustard/50 bg-mustard/[0.14] text-[#8a5f10]" },
  error: { icon: AlertTriangle, cls: "border-tomato/40 bg-tomato/[0.08] text-tomato" },
};

export function Banner({ tone = "info", title, body }: { tone?: BannerTone; title: string; body: string }) {
  const { icon: Icon, cls } = bannerMap[tone];
  return (
    <div className={cx("flex gap-3 rounded-[12px] border p-3.5", cls)}>
      <Icon size={17} className="mt-0.5 shrink-0" />
      <div className="min-w-0">
        <p className="text-[14px] font-semibold leading-5">{title}</p>
        <p className="text-[13px] leading-[18px] opacity-85">{body}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tab bar — active variant, docket badge (memory-load rule)          */
/* ------------------------------------------------------------------ */
import { Home, Receipt, User } from "lucide-react";

export function TabBar({
  active = "Home",
  badge = 2,
  onTap,
}: {
  active?: "Home" | "Orders" | "Account";
  badge?: number;
  onTap?: (t: "Home" | "Orders" | "Account") => void;
}) {
  const tabs = [
    { id: "Home" as const, icon: Home, screen: "home" as ScreenId },
    { id: "Orders" as const, icon: Receipt, screen: "status" as ScreenId },
    { id: "Account" as const, icon: User, screen: "account" as ScreenId },
  ];
  const nav = useNav();
  return (
    <nav className="relative flex h-[68px] shrink-0 items-start border-t border-ink/12 bg-cream/95 px-2 pt-2.5 backdrop-blur">
      {tabs.map((t) => {
        const on = active === t.id;
        const Icon = t.icon;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              onTap?.(t.id);
              if (nav.enabled && t.id !== active) nav.go(t.screen);
            }}
            className={cx(
              "hs relative flex flex-1 flex-col items-center gap-1 rounded-lg pt-1 pb-1 transition-colors",
              on ? "text-ink" : "text-ink-45 hover:text-ink-70"
            )}
          >
            <span className="relative">
              <Icon size={21} strokeWidth={on ? 2.4 : 1.8} />
              {t.id === "Home" && badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 grid h-4 min-w-4 place-items-center rounded-full bg-tomato px-1 font-mono text-[9px] font-bold text-cream">
                  {badge}
                </span>
              )}
            </span>
            <span className="text-[10.5px] font-medium tracking-[0.02em]">{t.id}</span>
            {on && <span className="absolute -top-2.5 h-[3px] w-7 rounded-full bg-tomato" />}
          </button>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Small helpers                                                      */
/* ------------------------------------------------------------------ */
export function AppBar({
  title,
  onBack,
  right,
  transparent = false,
}: {
  title?: string;
  onBack?: () => void;
  right?: ReactNode;
  transparent?: boolean;
}) {
  const nav = useNav();
  return (
    <header
      className={cx(
        "flex h-14 shrink-0 items-center gap-2 px-3",
        !transparent && "border-b border-ink/10 bg-cream"
      )}
    >
      <button
        type="button"
        onClick={() => (onBack ? onBack() : nav.enabled && nav.back())}
        aria-label="Back"
        className="hs grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-ink/[0.07]"
      >
        <ArrowLeft size={20} />
      </button>
      {title && <h1 className="flex-1 truncate font-display text-[17px] font-semibold">{title}</h1>}
      <div className="flex items-center gap-1">{right}</div>
    </header>
  );
}

export function StatusBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between px-6 pt-1 font-mono text-[12px] font-medium text-ink">
      <span className="tabular-nums">09:41</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M1 4.2a10 10 0 0 1 14 0" strokeLinecap="round" />
          <path d="M4 7a6 6 0 0 1 8 0" strokeLinecap="round" />
          <circle cx="8" cy="9.6" r="1" fill="currentColor" stroke="none" />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
          <rect x="0.6" y="0.6" width="20" height="9.8" rx="2.6" stroke="currentColor" strokeOpacity=".45" />
          <rect x="2.2" y="2.2" width="14" height="6.6" rx="1.4" fill="currentColor" />
          <path d="M22.4 4v3c.9-.3 1.4-.8 1.4-1.5S23.3 4.3 22.4 4Z" fill="currentColor" fillOpacity=".5" />
        </svg>
      </div>
    </div>
  );
}

export function Money({ v, className = "" }: { v: number; className?: string }) {
  return <span className={cx("font-mono tabular-nums", className)}>£{v.toFixed(2)}</span>;
}

export function Rule() {
  return <div className="h-px w-full bg-[repeating-linear-gradient(90deg,rgba(26,23,18,.35)_0_6px,transparent_6px_12px)]" />;
}
