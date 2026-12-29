export type PageId = "cover" | "grid" | "components" | "screens" | "prototype" | "rules";
export type ScreenId =
  | "welcome"
  | "home"
  | "item"
  | "allergens"
  | "docket"
  | "checkout"
  | "confirmed"
  | "status"
  | "account"
  | "declined";

export interface AutoLayout {
  dir: "vertical" | "horizontal";
  gap: number;
  pad: [number, number, number, number];
  align: string;
  sizing: string;
}

export interface FrameDef {
  id: string;
  page: PageId;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  kind: "screen" | "desktop" | "board" | "cover" | "ticket";
  screen?: ScreenId;
  grid?: { cols: number; margin: number; gutter: number };
  auto?: AutoLayout;
  layers?: string[];
  note?: string;
}

export interface Edge {
  from: string;
  to: string;
  trigger: string;
  action: string;
  transition: string;
  label?: string;
}

export const PAGES: { id: PageId; n: string; name: string }[] = [
  { id: "cover", n: "00", name: "Cover" },
  { id: "grid", n: "01", name: "Layout & Grids" },
  { id: "components", n: "02", name: "Components" },
  { id: "screens", n: "03", name: "Screens" },
  { id: "prototype", n: "04", name: "Prototype" },
  { id: "rules", n: "05", name: "8 Golden Rules" },
];

export const PHONE = { w: 375, h: 812 };
const COL = 475;
const ROW = 952;

const phoneGrid = { cols: 4, margin: 16, gutter: 8 };
const phoneAuto: AutoLayout = {
  dir: "vertical",
  gap: 16,
  pad: [16, 16, 16, 16],
  align: "Start · Fill container",
  sizing: "Fill container",
};

export const FRAMES: FrameDef[] = [
  // ---------------- 00 Cover ----------------
  {
    id: "cover",
    page: "cover",
    x: 0,
    y: 0,
    w: 1200,
    h: 760,
    title: "00 · Cover — Refectory",
    kind: "cover",
    grid: { cols: 12, margin: 48, gutter: 24 },
    auto: { dir: "vertical", gap: 24, pad: [48, 48, 48, 48], align: "Start · Fill container", sizing: "Fill container" },
    layers: ["Cover image", "Title block", "Meta row", "Concept legend"],
  },

  // ---------------- 01 Layout & grids ----------------
  {
    id: "g-phone",
    page: "grid",
    x: 0,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "01.1 · Mobile frame — 4 column grid",
    kind: "screen",
    screen: "home",
    grid: phoneGrid,
    auto: phoneAuto,
    note: "4 cols · 16 margin · 8 gutter — every mobile frame in this file",
    layers: ["Status bar", "App bar / Auto layout", "Date strip", "Menu list", "Tab bar"],
  },
  {
    id: "g-desktop",
    page: "grid",
    x: 475,
    y: 0,
    w: 1120,
    h: 760,
    title: "01.2 · Weekly menu board (web) — 12 column grid",
    kind: "desktop",
    grid: { cols: 12, margin: 40, gutter: 20 },
    auto: { dir: "vertical", gap: 32, pad: [40, 40, 40, 40], align: "Center · Fill container", sizing: "Fill container" },
    layers: ["Nav bar", "Hero / Auto layout", "Card grid (3 × 4col)", "Footer"],
    note: "Desktop uses the same 8px rhythm — 12 cols, 40 margin, 20 gutter",
  },
  {
    id: "g-spec",
    page: "grid",
    x: 1675,
    y: 0,
    w: 480,
    h: 1150,
    title: "01.3 · Spacing & type scale",
    kind: "board",
    layers: ["Spacing tokens", "Type scale", "Radius & border tokens"],
    note: "Spacing scale is the single source for every auto layout gap in the file",
  },

  // ---------------- 02 Components ----------------
  {
    id: "c-button",
    page: "components",
    x: 0,
    y: 0,
    w: 940,
    h: 760,
    title: "Button — component set · 4 variants × 4 states",
    kind: "board",
    auto: { dir: "vertical", gap: 20, pad: [28, 28, 28, 28], align: "Start · Hug contents", sizing: "Hug contents" },
    layers: ["Set frame", "Row: Type", "Instance grid", "Property chips"],
  },
  {
    id: "c-controls",
    page: "components",
    x: 1020,
    y: 0,
    w: 520,
    h: 760,
    title: "Input & feedback components",
    kind: "board",
    auto: { dir: "vertical", gap: 24, pad: [28, 28, 28, 28], align: "Start · Fill container", sizing: "Fill container" },
    layers: ["Text field set (4 states)", "Toggle (2)", "Stepper (2)", "Status banner (4)"],
  },
  {
    id: "c-tabbar",
    page: "components",
    x: 0,
    y: 800,
    w: 940,
    h: 440,
    title: "Tab bar + docket row — component sets",
    kind: "board",
    layers: ["Tab bar: Active = Home / Orders / Account", "Docket row: Default / Editing / Removed"],
  },
  {
    id: "c-live",
    page: "components",
    x: 1020,
    y: 800,
    w: 520,
    h: 570,
    title: "Live instance — edit properties in the inspector →",
    kind: "board",
    auto: { dir: "vertical", gap: 24, pad: [28, 28, 28, 28], align: "Start · Fill container", sizing: "Fill container" },
    layers: ["Instance / Button", "Instance / Chip", "Instance / Text field"],
    note: "Select this frame, then edit variant, boolean, text and instance-swap properties on the right",
  },

  // ---------------- 03 Screens ----------------
  {
    id: "s-welcome",
    page: "screens",
    x: 0 * COL,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "01 · Welcome & sign-in",
    kind: "screen",
    screen: "welcome",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["Status bar", "Brand mark", "Heading / Auto layout", "Sign-in button", "Legal footnote"],
  },
  {
    id: "s-home",
    page: "screens",
    x: 1 * COL,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "02 · Today's menu",
    kind: "screen",
    screen: "home",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["Status bar", "App bar", "Date strip", "Filter chips", "Menu cards", "Tab bar"],
  },
  {
    id: "s-item",
    page: "screens",
    x: 2 * COL,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "03 · Item detail",
    kind: "screen",
    screen: "item",
    grid: phoneGrid,
    auto: { ...phoneAuto, gap: 12, pad: [0, 16, 16, 16] },
    layers: ["Hero image", "Back button", "Title block", "Allergen tags", "Sticky action bar"],
  },
  {
    id: "s-allergens",
    page: "screens",
    x: 3 * COL,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "04 · Allergen filter (bottom sheet)",
    kind: "screen",
    screen: "allergens",
    grid: phoneGrid,
    auto: { ...phoneAuto, gap: 8 },
    layers: ["Scrim", "Sheet / Auto layout", "Allergen checkboxes", "Sticky footer"],
    note: "Sheet snaps to 88% height — drag handle + explicit Apply, never an implicit close",
  },
  {
    id: "s-docket",
    page: "screens",
    x: 4 * COL,
    y: 0,
    w: PHONE.w,
    h: PHONE.h,
    title: "05 · Docket (cart)",
    kind: "screen",
    screen: "docket",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["App bar", "Docket rows", "Undo snackbar", "Totals block", "Primary action"],
    note: "Removing a line is reversible — snackbar stays 6 seconds",
  },
  {
    id: "s-checkout",
    page: "screens",
    x: 0 * COL,
    y: ROW,
    w: PHONE.w,
    h: PHONE.h,
    title: "06 · Checkout",
    kind: "screen",
    screen: "checkout",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["App bar", "Order summary", "Pickup window", "Payment method", "Confirm button"],
  },
  {
    id: "s-confirmed",
    page: "screens",
    x: 1 * COL,
    y: ROW,
    w: PHONE.w,
    h: PHONE.h,
    title: "07 · Order printed",
    kind: "screen",
    screen: "confirmed",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["Receipt / Auto layout", "Docket code", "Stamp", "Done button"],
    note: "Dialog closure: the docket prints, the stamp lands, one clear exit",
  },
  {
    id: "s-status",
    page: "screens",
    x: 2 * COL,
    y: ROW,
    w: PHONE.w,
    h: PHONE.h,
    title: "08 · Pickup status",
    kind: "screen",
    screen: "status",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["Counter photo", "Progress steps", "Pickup code", "Edit / cancel"],
  },
  {
    id: "s-account",
    page: "screens",
    x: 3 * COL,
    y: ROW,
    w: PHONE.w,
    h: PHONE.h,
    title: "09 · Account & accessibility",
    kind: "screen",
    screen: "account",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["Profile", "Dietary profile", "Accessibility controls", "Payment", "Sign out"],
    note: "Universal usability: text size, contrast and motion controls live one tap from home",
  },
  {
    id: "s-declined",
    page: "screens",
    x: 4 * COL,
    y: ROW,
    w: PHONE.w,
    h: PHONE.h,
    title: "10 · Payment declined (error state)",
    kind: "screen",
    screen: "declined",
    grid: phoneGrid,
    auto: phoneAuto,
    layers: ["App bar", "Error banner", "Order preserved", "Two recovery actions"],
    note: "Errors say what happened, that nothing was lost, and what to do next",
  },

  // ---------------- 04 Prototype ----------------
  {
    id: "p-flow",
    page: "prototype",
    x: 0,
    y: 0,
    w: 1040,
    h: 760,
    title: "Prototype — flow map & interaction spec",
    kind: "board",
    layers: ["Flow starting point", "Interaction table", "Transition notes"],
  },
  {
    id: "p-notes",
    page: "prototype",
    x: 1120,
    y: 0,
    w: 460,
    h: 760,
    title: "Transitions & states",
    kind: "board",
    layers: ["Push / Pop", "Overlay", "Smart animate"],
  },

  // ---------------- 05 Rules ----------------
  ...Array.from({ length: 8 }).map((_, i) => ({
    id: `r-${i + 1}`,
    page: "rules" as PageId,
    x: (i % 4) * 400,
    y: Math.floor(i / 4) * 540,
    w: 340,
    h: 470,
    title: `Rule ${i + 1}`,
    kind: "ticket" as const,
    layers: ["Rule statement", "Mechanism", "Evidence link"],
  })),
];

export const EDGES: Edge[] = [
  { from: "s-welcome", to: "s-home", trigger: "Tap “Continue with Marlowe ID”", action: "Navigate", transition: "Push · left" },
  { from: "s-home", to: "s-item", trigger: "Tap menu card", action: "Navigate", transition: "Push · left" },
  { from: "s-home", to: "s-allergens", trigger: "Tap “Allergens” filter chip", action: "Open overlay", transition: "Move in · bottom" },
  { from: "s-allergens", to: "s-home", trigger: "Tap “Show 6 dishes”", action: "Close overlay", transition: "Move out · bottom" },
  { from: "s-item", to: "s-docket", trigger: "Tap “Add to docket”", action: "Navigate + toast", transition: "Push · left" },
  { from: "s-docket", to: "s-checkout", trigger: "Tap “Go to payment”", action: "Navigate", transition: "Push · left" },
  { from: "s-docket", to: "s-home", trigger: "Tap back / remove line", action: "Back", transition: "Pop · right" },
  { from: "s-checkout", to: "s-confirmed", trigger: "Tap “Place order · £12.20”", action: "Navigate", transition: "Push · left" },
  { from: "s-checkout", to: "s-declined", trigger: "Card ••4417 declined", action: "Navigate", transition: "Dissolve · 160ms" },
  { from: "s-declined", to: "s-checkout", trigger: "Tap “Use another card”", action: "Back", transition: "Pop · right" },
  { from: "s-confirmed", to: "s-status", trigger: "Tap “Track my pickup”", action: "Navigate", transition: "Push · left" },
  { from: "s-home", to: "s-account", trigger: "Tab bar · Account", action: "Navigate", transition: "Dissolve · 160ms" },
  { from: "s-status", to: "s-home", trigger: "Tab bar · Home", action: "Navigate", transition: "Dissolve · 160ms" },
];

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  kcal: number;
  tags: string[];
  allergens: string[];
  img: string;
  left: number;
}

export const MENU: MenuItem[] = [
  {
    id: "salmon",
    name: "Miso glazed salmon bowl",
    desc: "Brown rice, charred tenderstem, pickled ginger, sesame",
    price: 6.4,
    kcal: 620,
    tags: ["High protein", "Chef's pick"],
    allergens: ["Fish", "Soybeans", "Sesame", "Gluten"],
    img: "salmon",
    left: 12,
  },
  {
    id: "pasta",
    name: "Slow ragù pappardelle",
    desc: "Six-hour beef ragù, parmesan, flat-leaf parsley",
    price: 5.8,
    kcal: 710,
    tags: ["Chef's pick"],
    allergens: ["Gluten", "Milk", "Egg", "Celery"],
    img: "pasta",
    left: 4,
  },
  {
    id: "salad",
    name: "Charred broccoli & feta",
    desc: "Pearl barley, toasted almonds, lemon, cold-pressed oil",
    price: 4.9,
    kcal: 430,
    tags: ["Veggie", "Under 500 kcal"],
    allergens: ["Milk", "Nuts", "Gluten"],
    img: "salad",
    left: 0,
  },
];

export const ALLERGENS = [
  "Gluten",
  "Crustaceans",
  "Eggs",
  "Fish",
  "Peanuts",
  "Soybeans",
  "Milk",
  "Nuts",
  "Celery",
  "Mustard",
  "Sesame",
  "Sulphites",
  "Lupin",
  "Molluscs",
];

export interface Rule {
  n: string;
  title: string;
  applied: string;
  detail: string;
  evidence: string[];
}

export const RULES: Rule[] = [
  {
    n: "01",
    title: "Strive for consistency",
    applied: "One grid, one button language, one icon set — across all 10 screens.",
    detail:
      "Every mobile frame uses the same 4-column / 16 margin grid. Buttons only ever appear in 4 types, navigation is always a bottom tab bar, and the same 8px spacing scale drives every auto layout gap.",
    evidence: ["c-button", "s-home", "s-checkout"],
  },
  {
    n: "02",
    title: "Seek universal usability",
    applied: "Text size, contrast and reduced-motion controls one tap from Home.",
    detail:
      "Tap targets are ≥44px, allergens are never signalled by colour alone (they are written out), body copy starts at 15/22, and the sign-in offers Marlowe ID, passkey and PIN — three routes in.",
    evidence: ["s-account", "s-allergens", "s-welcome"],
  },
  {
    n: "03",
    title: "Offer informative feedback",
    applied: "Every action answers: accepted, working, or failed — with the reason.",
    detail:
      "Buttons move default → pressed → loading → success. The docket shows an undo toast, checkout shows a spinner with the amount held, and a declined card explains what happened and that the order was kept.",
    evidence: ["s-declined", "s-docket", "s-checkout"],
  },
  {
    n: "04",
    title: "Design dialogs to yield closure",
    applied: "The order prints as a docket with a code, a summary and one exit.",
    detail:
      "Confirmation is a full dialog, not a disappearing toast: itemised lines, pickup window, docket code A-247, stamp of approval, and a single “Done” that returns the user to a known state.",
    evidence: ["s-confirmed", "s-status"],
  },
  {
    n: "05",
    title: "Prevent errors",
    applied: "Constraints before consequences — quantities, allergens and payment.",
    detail:
      "The stepper stops at 1 and at remaining stock, the allergen sheet pre-selects the user's saved profile, sold-out dishes cannot be added, and payment is disabled until a window and a card are chosen.",
    evidence: ["s-allergens", "s-docket", "s-item"],
  },
  {
    n: "06",
    title: "Permit easy reversal of actions",
    applied: "Undo snackbar, editable quantities, and edit rights until pickup.",
    detail:
      "Removing a line gives a 6-second undo. Quantities are edited in place rather than re-entered. Until the counter starts plating, “Edit order” stays available on the status screen.",
    evidence: ["s-docket", "s-status", "s-checkout"],
  },
  {
    n: "07",
    title: "Keep users in control",
    applied: "Visible back, visible tabs, no auto-advance, cancel at any point.",
    detail:
      "Nothing proceeds without an explicit tap: no auto-submit, no forced upsell, no hidden charges — the total and the pickup window are stated before the confirm button, and leaving the sheet never applies silently.",
    evidence: ["s-item", "s-allergens", "s-checkout"],
  },
  {
    n: "08",
    title: "Reduce short-term memory load",
    applied: "Carry the order forward; never ask for what was already given.",
    detail:
      "The tab bar keeps a live docket badge, checkout repeats the full line items and window, the pickup code stays pinned on the status screen, and labels sit outside fields instead of vanishing placeholders.",
    evidence: ["s-checkout", "s-status", "s-home"],
  },
];

export const COMPONENT_SETS = [
  { name: "Button", props: "Type · State · Label (text) · Icon (bool) · Icon swap", variants: 16 },
  { name: "Chip / Filter", props: "State · Label (text)", variants: 3 },
  { name: "Text field", props: "State · Label (text) · Leading icon (swap)", variants: 4 },
  { name: "Toggle", props: "Value · Disabled (bool)", variants: 4 },
  { name: "Quantity stepper", props: "State · Count (text)", variants: 3 },
  { name: "Status banner", props: "Tone · Title · Body", variants: 4 },
  { name: "Docket row", props: "State · Dish · Price", variants: 3 },
  { name: "Tab bar", props: "Active · Badge (bool)", variants: 3 },
];
