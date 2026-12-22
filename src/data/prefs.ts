// The demo's Settings, per profile, remembered in this browser (like the app's accounts.json, but local
// to the visitor). Applied on every page: icon style and colour (Dock, cards, strip, launcher), profile colour, the card style, the
// Claude open dot, how long a Dock click shows the usage before opening Claude, and what a profile includes
// (Usage in the Dock, Claude window).
import { accounts, rgbOf, figuresStamp, type AccountId } from "./demo";
import { limitsHTML, numlineHTML, backWords, cardLimitsLabel, type Design, type TimeGone } from "./panelView";
import { jumpLineHTML } from "./jump";
import { isSplit } from "./split";
import manifest from "./icon-manifest.json";   // written by scripts/render-icons.sh

export const styles = [
  ["bars", "Two numbers"], ["rings", "Rings"], ["number", "Big number"],
  ["twinRings", "Twin rings"], ["segmented", "Segmented"], ["pace", "Pace bars"],
  ["statusTile", "Tile"], ["gauge", "Gauge"], ["worst", "Worst"], ["statusBar", "Tile + bar"],
  ["thinBars", "Bars"], ["batteries", "Batteries"], ["gaugeBar", "Gauge + bar"],
] as const;
export type Style = (typeof styles)[number][0];

// The ten profile colours (hue order, no plain red or green: those mean usage levels), as in the app.
export const colors: Record<string, string> = {
  orange: "#d97757", yellow: "#eab308", lime: "#84cc16", teal: "#14b8a6", cyan: "#06b6d4",
  blue: "#3b82f6", indigo: "#6366f1", purple: "#8b5cf6", fuchsia: "#d946ef", pink: "#ec4899",
};
// The icon's own colour and frame: the same plus graphite and "by usage" (follows the 5-hour level).
export const tileColors: Record<string, string> = { ...colors, graphite: "#3f3f46", usage: "usage" };
const levelHex = (p: number) => (p >= 95 ? "#eb445b" : p >= 80 ? "#ef4444" : p >= 50 ? "#f59e0b" : "#22c55e");

export type Prefs = {
  name: string; label: string; color: keyof typeof colors | string; style: Style;
  peek: number; hold: boolean; window: string;   // peek: Usage shows for, in seconds; 0 is none (only while Open Claude is on)
  refresh: string; notify: boolean; notifyAt: number; login: boolean; renew: boolean; panel: string;
  dataDir: string;         // the separate Claude window's data folder (a name under ~/Library/Application Support)
  iconColor: string;       // the icon's colour (Settings ▸ Dock icon ▸ Colour): picks the rendered picture (see iconSrc)
  frame: string;           // "" = no frame, else a tile colour; drawn as a ring over the icons in CSS
  dot: boolean;            // Claude open dot: an orange dot on the icon while the profile's Claude window is open
  showInDock: boolean;     // Dock icon ▸ Usage in the Dock: a Dock icon shows the usage (off: read in the background)
  win: boolean;            // Claude window ▸ Claude window: the profile has one (off: none; both off = usage only)
  dockRuns: DockRuns;      // Dock icon ▸ Dock app runs: At login, With Claude, When you start it (26.10.11)
  openClaude: boolean;     // Dock icon ▸ Open Claude (after 26.12.0): a Dock click shows the usage, then opens the Claude window; starting the
                           // Dock icon opens it and quitting the Dock icon quits it. It replaced Click, Opens from and With Dock icon.
  windowFollows?: boolean; // before then (Claude window ▸ With Dock icon), read once with opensFromDock to carry it over into openClaude
  opensFromDock?: boolean; // before then (Claude window ▸ Opens from: Dock click too)
  iconTg?: "mark" | "bar"; // Dock icon ▸ Time gone (after 26.12.0), under Icon while Pace bars is picked; Mark as built. Only stored here:
                           // the icon pictures are pre-drawn by the app build (scripts/render-icons.sh) and keep the tick
  notifyBack: boolean;     // Alerts ▸ Notify when back: one alert when a full limit resets
  iconFollows?: boolean;   // before 26.10.11 (read once to carry it over into dockRuns)
  showFable: boolean;      // Profile ▸ Fable's limit: shown and alerted (only where the plan has one; 26.11.0)
  mb: MenuBarLook;         // Menu bar (26.11.0)
};
export type DockRuns = "login" | "window" | "started";
/** A profile's menu bar icon, as the app's MenuBar card: on or off, a style, colours, label and what a full limit shows. */
export type MenuBarStyle = "bars" | "barsNumber" | "ring" | "ringNumber" | "number" | "twoNumbers";
export type MenuBarLook = { on: boolean; style: MenuBarStyle; colours: "levels" | "system" | "accent" | "profile"; label: boolean; whenFull: "countdown" | "red" };
export const menuBarFamilies: [string, [MenuBarStyle, string][]][] = [
  ["Bars", [["bars", "Two bars"], ["barsNumber", "Bars + number"]]],
  ["Rings", [["ring", "Ring"], ["ringNumber", "Ring + number"]]],
  ["Numbers", [["number", "Number"], ["twoNumbers", "Two numbers"]]],
];
const mbOn = (on: boolean): MenuBarLook => ({ on, style: "bars", colours: "levels", label: true, whenFull: "countdown" });
export const dockRunsChoices: [DockRuns, string][] = [["login", "At login"], ["window", "With Claude"], ["started", "When you start it"]];   // words: SEO (the app's, Settings)

const defaults: Record<AccountId, Prefs> = {
  home: { name: "home", label: "HOME", color: "orange", style: "bars", peek: 3, hold: true, window: "Standard", refresh: "5 min", notify: true, notifyAt: 90, login: true, renew: false, panel: "segments", dataDir: "Claude", iconColor: "orange", frame: "", dot: true, showInDock: true, win: true, dockRuns: "login", openClaude: true, notifyBack: true, showFable: true, mb: mbOn(true) },
  work: { name: "work", label: "WORK", color: "teal", style: "rings", peek: 3, hold: true, window: "Separate", refresh: "5 min", notify: true, notifyAt: 85, login: true, renew: true, panel: "rings", dataDir: "Claude-work", iconColor: "teal", frame: "", dot: true, showInDock: true, win: true, dockRuns: "login", openClaude: true, notifyBack: true, showFable: true, mb: mbOn(true) },
  side: { name: "side", label: "SIDE", color: "purple", style: "statusBar", peek: 3, hold: false, window: "Separate", refresh: "10 min", notify: false, notifyAt: 90, login: false, renew: false, panel: "glow", dataDir: "Claude-side", iconColor: "purple", frame: "", dot: true, showInDock: true, win: true, dockRuns: "started", openClaude: true, notifyBack: true, showFable: true, mb: mbOn(false) },
};

/** The profiles' order (26.11.0): set by dragging a profile's tile along the Settings strip. The dashboard, the
 *  launcher, the menu bar icons, the widget and the history follow it; the Dock icons stay where they are. */
const ORDER_KEY = "cl_audit.order";
export function loadOrder(): AccountId[] {
  const ids = accounts.map((a) => a.id);
  try {
    const v = JSON.parse(localStorage.getItem(ORDER_KEY) || "null");
    if (Array.isArray(v)) return [...v.filter((x) => ids.includes(x)), ...ids.filter((x) => !v.includes(x))] as AccountId[];
  } catch {}
  return ids;
}
export function saveOrder(o: AccountId[]) { try { localStorage.setItem(ORDER_KEY, JSON.stringify(o)); } catch {} }
/** A list of profiles (anything with an id) in the chosen order. */
export function ordered<T extends { id: string }>(list: T[]): T[] {
  const o = loadOrder();
  return [...list].sort((a, b) => o.indexOf(a.id as AccountId) - o.indexOf(b.id as AccountId));
}
/** Puts the elements matching sel (siblings in a row, each with its profile id in attr) in the chosen order. */
function reorder(sel: string, attr: string, after?: (el: HTMLElement, i: number) => void) {
  const o = loadOrder(), groups = new Map<Element, HTMLElement[]>();
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    const g = groups.get(el.parentElement!) ?? []; g.push(el); groups.set(el.parentElement!, g);
  });
  for (const els of groups.values()) {
    const anchor = els[els.length - 1].nextSibling, parent = els[0].parentElement!;
    const rank = (el: HTMLElement) => o.indexOf(el.getAttribute(attr) as AccountId);
    [...els].sort((a, b) => rank(a) - rank(b)).forEach((el, i) => { parent.insertBefore(el, anchor); after?.(el, i); });
  }
}

/** General ▸ How usage looks ▸ Widget: how the "Claude usage" widget draws the limits, and its look (26.11.0). */
export type WidgetLook = { design: Design; plate: "system" | "std" | "black" | "silver" };
const WIDGET_KEY = "cl_audit.widget";
const WIDGET_PLATES: WidgetLook["plate"][] = ["system", "std", "black", "silver"];
const WIDGET_DESIGNS: Design[] = ["glow", "rings", "numbers", "segments", "pace"];
/** What is stored is taken only as far as it is one of the known looks and designs: anything else is the default. */
export function loadWidget(): WidgetLook {
  const out: WidgetLook = { design: "segments", plate: "std" };
  try {
    const v = JSON.parse(localStorage.getItem(WIDGET_KEY) || "null");
    if (v && typeof v === "object") {
      if (WIDGET_PLATES.includes(v.plate)) out.plate = v.plate;
      if (WIDGET_DESIGNS.includes(v.design)) out.design = v.design;
    }
  } catch {}
  return out;
}
export function saveWidget(w: WidgetLook) { try { localStorage.setItem(WIDGET_KEY, JSON.stringify(w)); } catch {} }

/** General settings ▸ Dashboard cards: one card style for every profile card (dashboard and Overview). */
const CARD_KEY = "cl_audit.cardStyle";
const cardDesigns = ["glow", "rings", "numbers", "segments", "pace"];
export function loadCardStyle(): Design {
  try { const v = localStorage.getItem(CARD_KEY); if (v && cardDesigns.includes(v)) return v as Design; } catch {}
  return "segments";
}
export function saveCardStyle(d: Design) {
  try { localStorage.setItem(CARD_KEY, d); } catch {}
}

/** General settings ▸ Time gone (after 26.12.0): how much of a limit's window has gone, as a surface draws it: Mark (a white tick
 *  across the usage bar) or Bar (a thin bar above it). Chosen for the dashboard cards and for the widget, each only while its
 *  look draws it (Pace or Segmented); Bar as built. */
export type TimeGoneSurface = "card" | "widget";
const TG_KEY = "cl_audit.timeGone";
export function loadTimeGone(s: TimeGoneSurface): TimeGone {
  try { const v = JSON.parse(localStorage.getItem(TG_KEY) || "null")?.[s]; if (v === "mark" || v === "bar") return v; } catch {}
  return "bar";
}
export function saveTimeGone(s: TimeGoneSurface, v: TimeGone) {
  try { const o = JSON.parse(localStorage.getItem(TG_KEY) || "null") ?? {}; localStorage.setItem(TG_KEY, JSON.stringify({ ...o, [s]: v })); } catch {}
}

/** General settings ▸ App icon: cl_audit's own icon (images drawn by the app: build/UsageDock --render-app-icon). */
export const appIconStyles: [string, string][] = [["panel", "Front panel"], ["stack", "Stack"], ["meter", "VU meter"], ["levels", "Level meter"], ["knob", "Knob"], ["monogram", "Monogram"]];
export const panelChoices: [keyof AppIcon, string, [string, string][]][] = [
  ["plate", "Plate", [["grey", "Grey"], ["greyLit", "Lit frame"], ["orange", "Orange"]]],
  ["display", "Display", [["cyan", "Cyan"], ["bluish", "Bluish"], ["orange", "Orange"], ["levels", "Levels"]]],
  ["keys", "Keys", [["classic", "Classic"], ["graphite", "Graphite"], ["strip", "Strip"], ["round", "Round"], ["tonal", "Plate"], ["wide", "Wide"]]],
  ["slot", "Slot", [["lit", "Lit"], ["light", "Light"], ["dark", "Dark"]]],
];
export type AppIcon = { style: string; plate: string; display: string; keys: string; slot: string };
const APP_ICON_KEY = "cl_audit.appIcon";
export const appIconDefault: AppIcon = { style: "panel", plate: "grey", display: "cyan", keys: "classic", slot: "lit" };
export function loadAppIcon(): AppIcon {
  try { const v = JSON.parse(localStorage.getItem(APP_ICON_KEY) || "null"); if (v && typeof v === "object") return { ...appIconDefault, ...v }; } catch {}
  return { ...appIconDefault };
}
export function saveAppIcon(a: AppIcon) { try { localStorage.setItem(APP_ICON_KEY, JSON.stringify(a)); } catch {} }
export const appIconSrc = (a: AppIcon) =>
  `/img/app-icons/${a.style === "panel" ? `panel-${a.plate}-${a.display}-${a.keys}-${a.slot}` : a.style}.png`;

/** The app offers these refresh intervals. */
export const refreshChoices = ["2 min", "5 min", "10 min", "15 min"];

const KEY = "cl_audit.settings.v4"; // v4: the usage shows for 3 s by default

export function loadPrefs(): Record<AccountId, Prefs> {
  let saved: Partial<Record<AccountId, Partial<Prefs>>> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch {}
  const out = {} as Record<AccountId, Prefs>;
  for (const a of accounts) {
    const sv = saved[a.id] ?? {};
    out[a.id] = { ...defaults[a.id], ...sv };   // fields added later get their defaults
    out[a.id].mb = { ...defaults[a.id].mb, ...(sv.mb ?? {}) };
    // carried over as the app does (26.10.11): Open at login on → At login; "start or quit the Dock icon too" → With
    // its window; both off → When started ("open or quit the Claude window too" stays the window switch)
    if (sv.dockRuns === undefined && (sv.login !== undefined || sv.iconFollows !== undefined))
      out[a.id].dockRuns = sv.login ? "login" : sv.iconFollows ? "window" : "started";
    // after 26.12.0 Click, Opens from and With Dock icon are one switch, Open Claude: on when a Dock click could open the window
    // (Config.swift: Opens from ▸ Only when asked → off whatever the click was; else the click: Usage, then Claude and Open Claude → on,
    // Details panel → off; Click ▸ Open Claude, straight away, also sets Usage shows for to none)
    if (sv.openClaude === undefined && (sv.opensFromDock !== undefined || sv.click !== undefined)) {
      const c = sv.click as string | undefined;
      out[a.id].openClaude = sv.opensFromDock === false ? false : c !== "Details panel" && c !== "Usage panel";
      if (out[a.id].openClaude && c === "Claude") out[a.id].peek = 0;
    }
    delete (out[a.id] as any).click;
    delete out[a.id].windowFollows; delete out[a.id].opensFromDock; delete (out[a.id] as any).click;
    if (!refreshChoices.includes(out[a.id].refresh)) out[a.id].refresh = "2 min";   // earlier versions offered 1 min
    // a colour or panel design that isn't one on offer: the profile's own colour (it goes into CSS), the Segments panel
    const color = out[a.id].color;
    if (typeof color !== "string" || !Object.hasOwn(colors, color)) out[a.id].color = defaults[a.id].color;
    if (!cardDesigns.includes(out[a.id].panel)) out[a.id].panel = "segments";
  }
  return out;
}

export function savePrefs(p: Record<AccountId, Prefs>) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
}

/**
 * The icon pictures are rendered by the app (scripts/render-icons.sh), one per colour for the styles the
 * colour changes (the manifest lists them); the other styles have one picture for every colour. "By usage"
 * and graphite draw the same picture, except for a style whose tile follows the 5-hour level.
 */
const tintStyles: string[] = manifest.tintStyles;
const usageStyles: string[] = manifest.usageStyles;
const colourPart = (style: Style, color: string) =>
  !tintStyles.includes(style) ? "" : `-${color === "usage" && !usageStyles.includes(style) ? "graphite" : color in tileColors ? color : "orange"}`;
export const iconSrc = (id: AccountId, style: Style, color: string = defaults[id].iconColor) => `/img/acc/${id}-${style}${colourPart(style, color)}.png`;
export const laneSrc = (id: AccountId, style: Style, i: number | string, color: string = defaults[id].iconColor) => `/img/acc/lane-${id}-${style}${colourPart(style, color)}-${i}.png`;
export const defaultStyle = (id: AccountId) => defaults[id].style;
export const defaultColor = (id: AccountId) => colors[defaults[id].color];

/** Puts the saved choices on the page: icons, profile colours, names. */
/** Every dashboard card's two limits in the card style; in the split (data/split.ts) they are Terminal's account's (the
 *  sample figures), read through Terminal's sign-in, so the card still shows numbers. */
export function fillCardLimits(p = loadPrefs()) {
  const design = loadCardStyle();
  document.querySelectorAll<HTMLElement>("[data-card-limits]").forEach((el) => {
    // data-none: the card's numbers are held back (cardState.ts, the "Held back" state): the limits with no numbers
    const id = el.dataset.cardLimits as AccountId, split = isSplit(id), none = el.hasAttribute("data-none");
    // (a demo state with numbers changes the figures themselves: figuresStamp)
    const tg = loadTimeGone("card");
    // under the bars, after them: old numbers' amber line and the week's jump line (the status line sits between, AccountCard.astro)
    const card = el.closest<HTMLElement>(".acc"), acc = accounts.find((x) => x.id === id);
    let historyOff = false; try { historyOff = localStorage.getItem("cl_audit.usageHistory") === "0"; } catch {}
    const nl = card?.querySelector<HTMLElement>("[data-numline-slot]"), js = card?.querySelector<HTMLElement>("[data-jump-slot]");
    if (nl) nl.innerHTML = !split && !none ? numlineHTML(id) : "";
    if (js) js.innerHTML = !split && !none && acc?.jump ? jumpLineHTML(id, historyOff) : "";
    const key =`${design}:${p[id].showFable ? 1 : 0}:${split ? 1 : 0}:${none ? 1 : 0}:${tg}:${figuresStamp(id)}`;
    if (el.dataset.design === key) return;
    el.dataset.design = key;
    el.innerHTML = split ? limitsHTML("sample", design, false, false, { tg }) : none ? limitsHTML(id, design, false, true) : limitsHTML(id, design, false, false, { credits: true, tg, pace: true });
    if (!split) el.setAttribute("aria-label", cardLimitsLabel(id, none));   // (what the card shows: its numbers, or none)
  });
}

export function applyPrefs(p = loadPrefs()) {
  const root = document.documentElement;
  // the Dock's cl_audit tile shows the chosen app icon, as in the app while it runs
  document.querySelectorAll<HTMLImageElement>("[data-front-app] img").forEach((img) => (img.src = appIconSrc(loadAppIcon())));
  for (const a of accounts) {
    const pr = p[a.id];
    const c = Object.hasOwn(colors, pr.color) ? colors[pr.color] : defaultColor(a.id);
    root.style.setProperty(`--acc-${a.id}`, c);
    // the same colour as "r, g, b", for the keys' lit LED (.pill.tint): the card's Show window and the panel's Claude
    // key take the profile's own colour (26.11.85, ProfileLED.keyTint)
    root.style.setProperty(`--acc-${a.id}-rgb`, rgbOf(/^#[0-9a-f]{6}$/i.test(c) ? c : a.hex));
    root.classList.toggle(`dot-${a.id}`, pr.dot && pr.win);   // no window, no Claude open dot
    root.style.setProperty(`--frame-${a.id}`, a.five >= 100 ? "transparent" : pr.frame ? (pr.frame === "usage" ? levelHex(a.five) : tileColors[pr.frame] ?? "transparent") : "transparent");
    // the two switches in Profile: without a Claude window a card has no window switch and no Open/Show window;
    // with both off (usage only) one display says so instead of the switches, and only "⋯" is left.
    // In the Dock: no Dock icon tile without Usage in the Dock, no Claude tile without a Claude window.
    const usageOnly = !pr.showInDock && !pr.win;
    document.querySelectorAll<HTMLElement>(`.acc[data-account="${a.id}"]`).forEach((c) => {
      c.classList.toggle("no-window", !pr.win && !usageOnly);
      c.classList.toggle("usage-only", usageOnly);
    });
    document.querySelectorAll<HTMLElement>(`.dock-item[data-pop="${a.id}"]`).forEach((t) => (t.hidden = !pr.showInDock));
    document.querySelectorAll<HTMLElement>(`.dock-item[data-open-desktop="${a.id}"]`).forEach((t) => (t.hidden = !pr.win));
    document.querySelectorAll<HTMLImageElement>(`img[data-acc-icon="${a.id}"]`).forEach((img) => {
      // while a limit is full the Dock icon is the countdown, whatever the style (the demo's full profile)
      const src = a.five >= 100 ? a.icon : iconSrc(a.id, pr.style, pr.iconColor);
      if (img.getAttribute("src") !== src) img.src = src;
    });
  }
  // the card style: every profile card draws its two limits in it
  // Profile ▸ Fable's limit: published for panelView (which draws the Fable row) before anything is redrawn
  (window as any).clShowFable = Object.fromEntries(accounts.map((a) => [a.id, p[a.id].showFable]));
  fillCardLimits(p);
  // the profiles' order (26.11.0): dashboard keys and cards, the history's legend, the launcher (its ⌘1, ⌘2… follow)
  // and the Settings strip; never the Dock
  reorder(".dash-bar [data-chip]", "data-chip");
  reorder(".dash-cards > [data-account]", "data-account");
  reorder(".legend-item[data-account]", "data-account");
  reorder(".mini-palette > .row[data-open-desktop]", "data-open-desktop", (el, i) => { const k = el.querySelector(".kbd"); if (k) k.textContent = `⌘${i + 1}`; el.classList.toggle("sel", i === 0); });
  reorder(".settings .strip [data-select-acc]:not([data-select-acc='general'])", "data-select-acc");
  // the profiles' menu bar icons in the site's menu bar (26.11.0)
  (window as any).clMenuBar?.(p);
  // "back at 15:28": counted from the visitor's clock (the demo's full limit resets this many minutes from now)
  document.querySelectorAll<HTMLElement>("[data-back-min]").forEach((el) => (el.textContent = backWords(+el.dataset.backMin!)));
  (window as any).clPeekMs = (id: AccountId) => Math.round((p[id]?.peek ?? 0.75) * 1000) + 400;
  // Show emails: on in the demo (the demo's addresses are made up) unless the visitor turned it off; the app itself starts
  // with it off (26.11.87), the demo shows them so the pages read in full
  let showEmails = true;
  try { showEmails = localStorage.getItem("cl_audit.showEmails") !== "0"; } catch {}
  root.classList.toggle("hide-emails", !showEmails);
  // General ▸ Privacy ▸ Usage history (26.11.0): off, no session file is read, so the dashboard's history is hidden
  let history = true;
  try { history = localStorage.getItem("cl_audit.usageHistory") !== "0"; } catch {}
  root.classList.toggle("no-history", !history);
  // General ▸ Privacy ▸ Show Claude's status problems (after 26.12.0): off, the status page isn't read and no dot or line shows
  let status = true;
  try { status = localStorage.getItem("cl_audit.showStatus") !== "0"; } catch {}
  root.classList.toggle("no-status", !status);
}
