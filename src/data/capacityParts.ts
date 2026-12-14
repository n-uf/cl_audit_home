// Three more forms of the Capacity value (cl_audit after 26.12.0): the block on top of the launcher (Modules/audit_ui/
// CapacityLauncherBlock.swift, Sources/CapacityLauncher.swift), the Capacity widget in three sizes (CapacityWidgetViews.swift,
// CapacityWidgetValue.swift) and the menu bar item with its menu and the line in a profile's own menu (CapacityBar*.swift, still in review
// in the app). Each only chooses and words what the card's `facts` hold (data/capacity.ts: one sum for the card, the block, the widget and
// the item); none adds anything up. Pure: values in, HTML out, the clock passed in, so the checks run under node.
//
// Names: the launcher's block and the widget say a hidden address as "hidden address" in their words, as the app does (no click there); the
// menu bar item's menu draws it as the blurred stand-in a click shows, as the profiles' own menus do. The item in the bar names no account.
import { change, moment, needsRuns, fullWords, percent, weekOf, ago, weekday, type Card, type CapPrefs, type Facts, type Place, type Run } from "./capacity";
import { chartSVG, esc, nameHTML, nameWordsHTML, runsHTML } from "./capacityView";
import { dayWords, money, MONTH } from "./billing";
import { barState, barHeadline, barSpoken, countdown, upcoming } from "./capacityBar";

// ── The timeline in each form ────────────────────────────────────────────────────────────────────────────────────────
export type FitKind = "launch" | "widget" | "menu";
/** The height the timeline is drawn at in each form (the width is the element's own: capacityFit.ts draws it again at that width). The block
 *  and the menu leave out the row of payments, as the app does (the line under the timeline says the next one). */
export const FIT_H: Record<FitKind, number> = { launch: 128, widget: 162, menu: 116 };
const FIT_W: Record<FitKind, number> = { launch: 300, widget: 300, menu: 300 };
/** The chart a form draws: the card's, with no payments row where the form says the next one in words. */
export const chartFor = (c: Card, k: FitKind) => (c.chart ? (k === "widget" ? c.chart : { ...c.chart, renewals: [], next: null }) : null);
const chartBox = (c: Card, k: FitKind) => {
  const ch = chartFor(c, k);
  return ch ? `<div class="cap-chart cap-fit" data-cap-fit="${k}">${chartSVG(ch, FIT_W[k], FIT_H[k])}</div>` : "";
};

const monthShort = (now: Date) => MONTH[now.getMonth()].slice(0, 3);
const weekdayDate = (d: Date) => `${weekday(d)} ${d.getDate()}`;
const plain = (runs: Run[]) => runs.map((r) => r.t).join("");

// ── The block on top of the launcher ─────────────────────────────────────────────────────────────────────────────────
/** After the total: "of an Ultra week · 3 of 5 full · 1 not counted", and "· read 3 h ago" in the caution colour when a number is old. */
export function launcherWords(f: Facts): Run[] {
  const out: Run[] = [{ t: "of " + weekOf(f.unit) }];
  if (f.counted > 1) out.push({ t: ` · ${f.full} of ${f.counted} full` });
  else if (f.counted === 1 && f.full === 1) out.push({ t: " · full" });
  if (f.missing > 0) out.push({ t: ` · ${f.missing} not counted` });
  if (f.stale && f.oldest != null) out.push({ t: " · read " + ago(f.oldest), k: "caution" });
  return out;
}
/** "Dec $124.20 · side renews 16 Dec est.": the month's total, and the payment that comes first, counted or not. */
export function launcherMonth(f: Facts, now: Date): Run[] {
  const out: Run[] = [];
  if (f.spend.total > 0) out.push({ t: monthShort(now) + " " + money(f.spend.total), k: "strong" });
  const next = f.renewals[0];
  if (next) {
    if (out.length) out.push({ t: " · " });
    out.push({ t: next.name, k: "name" }, { t: " renews " + dayWords(new Date(next.at)) }, { t: " est.", k: "muted" });
  }
  return out;
}
/** What VoiceOver reads of the block: no names. */
export function launcherSpoken(c: Card, now: Date): string {
  const f = c.facts;
  if (c.total == null) return "Capacity: nothing to add up.";
  const rest = plain(launcherWords(f).slice(1)).replace(/ · /g, ", ");
  let s = `Capacity: ${c.total} of ${weekOf(f.unit)} left${rest}. ` + plain(needsRuns(f, { from: false, short: true })).replace(/ · /g, ", ") + ".";
  if (f.spend.total > 0) s += ` ${MONTH[now.getMonth()]} ${money(f.spend.total)}.`;
  if (f.renewals[0]) s += ` Next renewal ${dayWords(new Date(f.renewals[0].at))}, estimated.`;
  return s;
}
export const LAUNCHER_HINT = "Opens the Dashboard at its capacity card";
/** Where the block leads: the Dashboard at the card wherever Settings ▸ General ▸ Capacity put it (the card has the id `capacity`), and
 *  to the Dashboard alone, with a hint that doesn't promise a card, when the card is off. */
export const launcherLink = (place: Place = "top") => (place === "off" ? { href: "/dashboard/", hint: "Opens the Dashboard" } : { href: "/dashboard/#capacity", hint: LAUNCHER_HINT });

/** The block: "Capacity", the total with its words, the timeline, and one line: what you use and whether it is covered, with the month and the
 *  next renewal at the right. The whole block is one link to the Dashboard (the app's button: it opens it at its capacity card). */
export function launcherHTML(c: Card, now: Date, place: Place = "top") {
  const { href, hint } = launcherLink(place);
  const f = c.facts;
  const head = c.total == null
    ? `<span class="cl-msg">Nothing to add up</span>`
    : `<span class="cl-line"><b class="cl-total${f.stale ? " warn" : ""}">${esc(c.total)}</b> <span>${runsHTML(launcherWords(f), nameWordsHTML)}</span></span>`;
  const use = c.total == null ? "" : `<div class="cl-use"><span>${runsHTML(needsRuns(f, { from: false, short: true }), nameWordsHTML)}</span><span class="cl-month">${runsHTML(launcherMonth(f, now), nameWordsHTML)}</span></div>`;
  const label = c.total == null ? "Capacity: nothing to add up." : launcherSpoken(c, now);
  return `<a class="capcard cap-launch" href="${href}" data-cap-launch title="${hint}" aria-label="${esc(label + " " + hint + ".")}">` +
    `<span class="cl-top"><span class="cl-label">Capacity</span>${head}</span>${c.total == null ? "" : chartBox(c, "launch")}${use}</a>`;
}

// ── The widget ───────────────────────────────────────────────────────────────────────────────────────────────────────
export type WidgetSize = "small" | "medium" | "large";
export type Plate = "system" | "std" | "black" | "silver";

/** The weekly resets still to come at `now` that bring something back, at most `limit` (CapacityWidgetFrame.coming). */
const coming = (f: Facts, now: Date, limit = 3) => f.resets.filter((e) => e.at > now.getTime()).slice(0, limit);
/** "Covered to every reset", "Covered for 7 days", "Short from Sat 09:00", "Nothing left now"; null with no pace (verdict). */
export function verdict(f: Facts, now: Date): { words: string; covered: boolean } | null {
  const cv = f.timeline.cover;
  if (cv.kind === "covered") return { words: f.timeline.nextBack ? "Covered to every reset" : "Covered for 7 days", covered: true };
  if (cv.kind === "short") return { words: cv.from - now.getTime() <= 60000 ? "Nothing left now" : "Short from " + moment(new Date(cv.from)), covered: false };
  return null;
}
/** "Dec: $120 + $4.20 credits". */
export function spendWords(f: Facts, now: Date): string | null {
  const s = f.spend;
  if (!(s.plans > 0 || s.credits > 0)) return null;
  const parts = [s.plans > 0 ? money(s.plans) : "", s.credits > 0 ? money(s.credits) + " credits" : ""].filter(Boolean);
  return monthShort(now) + ": " + parts.join(" + ");
}
/** "Dec $124.20 · next pay Tue 15 est.": the month's total and the next payment (the medium widget's line). */
export function spendShort(f: Facts, now: Date): string | null {
  const parts: string[] = [];
  if (f.spend.total > 0) parts.push(monthShort(now) + " " + money(f.spend.total));
  const next = f.renewals.find((r) => r.at > now.getTime());
  if (next) parts.push("next pay " + weekdayDate(new Date(next.at)) + " est.");
  return parts.length ? parts.join(" · ") : null;
}
/** The payments after the timeline's edge: "Then renews: home 23 Dec est." (at most two). */
function thenRenews(f: Facts, now: Date, limit = 2): string {
  const later = f.renewals.filter((r) => r.at > now.getTime() && r.at > f.timeline.to).slice(0, limit);
  return later.length ? "Then renews: " + later.map((r) => `${nameWordsHTML(r.name)} ${dayWords(new Date(r.at))} est.`).join(" · ") : "";
}
const staleWords = (f: Facts) => (f.stale && f.oldest != null ? "read " + ago(f.oldest) : null);

/** What VoiceOver reads of the widget: no names. */
export function widgetSpoken(c: Card, now: Date): string {
  const f = c.facts;
  if (c.total == null) return "Capacity: nothing to add up.";
  let s = `Capacity: ${c.total} of ${weekOf(f.unit)} left, ${fullWords(f).replace(/ · /g, ", ")}.`;
  const old = staleWords(f);
  if (old) s += " The numbers are old: " + old + ".";
  const v = verdict(f, now);
  if (v) s += " " + v.words + ".";
  const next = coming(f, now, 1)[0];
  if (next) s += ` Next change: ${change(next.change)} ${moment(new Date(next.at))}.`;
  return s;
}

const widgetHead = (meta: string | null, warn = false) =>
  `<div class="wc-head"><b>CAPACITY</b>${meta ? `<span class="wc-meta${warn ? " warn" : ""}">${esc(meta)}</span>` : ""}</div>`;
const widgetNumber = (total: string, big: number) => {
  const digits = total.endsWith("%") ? total.slice(0, -1) : total;
  return `<span class="wc-num" style="font-size:${big}px"><b>${esc(digits)}</b><i>%</i></span>`;
};
const cellsHTML = (f: Facts) =>
  `<span class="wc-cells" aria-hidden="true">${f.cells.map((x) => `<span class="${x.wide ? "w" : ""}"><i style="width:${Math.round(Math.min(Math.max(x.level, 0), 1) * 100)}%"></i></span>`).join("")}</span>`;

/** The widget in one size, on the plate the Widget card's Look gives it (the app's widget takes the widget background of the Mac). */
export function widgetCapHTML(c: Card, size: WidgetSize, plate: Plate, now: Date) {
  const f = c.facts, cls = `wg wg-${plate} wgc wgc-${size[0]}`;
  const wrap = (inner: string) => `<div class="${cls}" role="img" aria-label="${esc("The Capacity widget, " + size + " size. " + widgetSpoken(c, now))}">${inner}</div>`;
  if (c.total == null) {
    const title = size === "small" ? "Nothing to add up" : "Nothing to add up yet";
    return wrap(widgetHead(null) + `<div class="wc-msg"><b>${title}</b>${size === "small" ? "" : `<span>Each account below says why it isn't counted.</span>`}</div>`);
  }
  const old = staleWords(f), v = verdict(f, now), next = coming(f, now, size === "small" ? 1 : 3);
  if (size === "large") {
    const second = c.totalWords[1] ?? "";
    const spend = spendWords(f, now), then = thenRenews(f, now);
    return wrap(
      widgetHead(c.note, f.stale) +
      `<div class="wc-big">${widgetNumber(c.total, 40)}<span class="wc-words"><span>of ${weekOf(f.unit)} left</span><span>${esc(second)}</span></span></div>` +
      `<div class="wc-fullrow"><span>${esc(fullWords(f))}</span>${cellsHTML(f)}</div>` +
      chartBox(c, "widget") +
      `<div class="wc-needs">${runsHTML(needsRuns(f), nameWordsHTML)}</div>` +
      (spend || then ? `<div class="wc-foot"><span>${spend ? esc(spend) : ""}</span><span>${then}</span></div>` : "") +
      (f.notCounted.length ? `<div class="wc-nc">${f.notCounted.map((n) => `${nameWordsHTML(n.name)}: ${esc(n.reason)}`).join(" · ")}</div>` : ""));
  }
  if (size === "medium") {
    return wrap(
      widgetHead(old ?? fullWords(f), old != null) +
      `<div class="wc-mid"><div class="wc-left">${widgetNumber(c.total, 40)}<span class="wc-sub">${esc(f.unit)} week left</span>${old ? `<span class="wc-sub2">${esc(fullWords(f))}</span>` : ""}</div>` +
      `<div class="wc-back"><b>COMES BACK</b>${next.length ? next.map((e) =>
        `<div class="wc-ch"><span class="wc-when">${esc(moment(new Date(e.at)))}</span><span class="wc-who">${nameWordsHTML(e.name)}</span><span class="wc-amt">${esc(change(e.change))}</span></div>`).join("") : `<span class="wc-none">Nothing in the next days</span>`}</div></div>` +
      `<div class="wc-foot"><span class="${v ? (v.covered ? "good" : "warn") : ""}"><b>${v ? esc(v.words) : ""}</b></span><span>${esc(spendShort(f, now) ?? "")}</span></div>`);
  }
  const first = next[0];
  return wrap(
    widgetHead(null) +
    `<div class="wc-left">${widgetNumber(c.total, 34)}<span class="wc-sub">${esc(f.unit)} week left</span><span class="wc-sub2">${esc(fullWords(f))}</span>${old ? `<span class="wc-sub2 warn">${esc(old)}</span>` : ""}</div>` +
    (first ? `<div class="wc-ch"><span class="wc-when">${esc(moment(new Date(first.at)))}</span><span class="wc-amt">${esc(change(first.change))}</span></div>` : "") +
    (v ? `<b class="wc-v ${v.covered ? "good" : "warn"}">${v.covered ? "Covered" : esc(v.words)}</b>` : ""));
}

// ── The menu bar item's menu ─────────────────────────────────────────────────────────────────────────────────────────
// The item, its state and its line are in data/capacityBar.ts (every page with the menu bar draws them); this is the menu, which the menu bar
// loads when it opens. They are re-exported here, so what draws the Capacity forms has one place to import them from.
export * from "./capacityBar";

/** The item's menu: the total and how many are full; the next reset (the moment first, the countdown first while the item is lit); who brings it
 *  and the one after; the compact timeline; then Open the Dashboard and Capacity settings. */
export function barMenuHTML(c: Card, cap: CapPrefs, now: Date) {
  return barMenuBodyHTML(c, cap, now) + BAR_MENU_KEYS;
}
/** The two keys under the item's menu. They are drawn once, when the menu opens, and never again while it is open: a key the keyboard has
 *  reached keeps its focus through the minute's redraws, which replace only the body above them. */
export const BAR_MENU_KEYS = `<hr><button type="button" class="mbm-it" data-mbm="capdash">Open the Dashboard</button><button type="button" class="mbm-it" data-mbm="capsettings">Capacity settings</button>`;
/** What the item's menu says (the `.mbm-cap` block): the part the minute's redraw replaces. */
export function barMenuBodyHTML(c: Card, cap: CapPrefs, now: Date) {
  const f = c.facts, st = barState(f, cap.below), next = upcoming(f, now);
  let body = "";
  if (st === "allFull") body += `<p class="cm-note">Every account is full: no reset brings anything back</p>`;
  else if (st === "quiet" || st === "lit") {
    if (next[0]) {
      const r = next[0], count = "in " + countdown(r.at, now), mo = moment(new Date(r.at));
      body += `<div class="cm-next"><span>Next reset</span><b>${esc(st === "lit" ? count : mo)}</b><span class="cm-r">${esc(st === "lit" ? mo : count)}</span></div>`;
      const o = next[1];
      body += `<p class="cm-who">${nameHTML(r.name)} brings back ${esc(percent(r.change))}${o ? ` · then ${nameHTML(o.name)} ${esc(change(o.change))} ${esc(moment(new Date(o.at)))}` : ""}</p>`;
    } else body += `<p class="cm-note">No reset is known to bring anything back</p>`;
    body += chartBox(c, "menu");
  }
  if (st !== "nothing") {
    if (f.stale && f.oldest != null) body += `<p class="cm-note warn">Some numbers are old: the oldest was read ${esc(ago(f.oldest))}.</p>`;
    if (f.missing > 0) body += `<p class="cm-note">${f.missing} of ${f.accounts} accounts ${f.missing === 1 ? "isn't" : "aren't"} counted.</p>`;
  }
  return `<div class="mbm-cap" role="group" aria-label="${esc(barSpoken(c, cap, now))}"><div class="cm-head"><b>CAPACITY</b><span class="${st === "lit" ? "lit" : ""}">${esc(barHeadline(c, st))}</span></div>${body}</div>`;
}
