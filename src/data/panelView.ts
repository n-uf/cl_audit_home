// The app's usage panel in its five designs (Glow bars, Twin rings, Big numbers, Segmented, Pace bars),
// drawn from a profile's figures. "large" is the full panel (Settings preview); otherwise the compact one
// the Dock shows on a click. Same layout rules as the app's PanelDesigns.swift.
import { accounts, rgbOf, updatedLine, numbersWords, NO_PLAN_WORDS, type AccountId } from "./demo";
import { emailHTML, escapeHTML } from "./emails";
import { TERMINAL, SPLIT_WORDS, twoNamesBadgeHTML, windowLineHTML } from "./split";
import { creditsRow, creditsFill, creditsSegmentTone, creditsBreathing, CREDITS_NEAR_FROM, CREDITS_ROW_WORDS, CREDITS_ROW_COLORS } from "./credits.mjs";
import { weekResetInMenu, weekResetAsKey, WEEK_RESET_WORDS } from "./weekReset.mjs";
import { markAt, markOverhang } from "./timeGone.mjs";

export type Design = "glow" | "rings" | "numbers" | "segments" | "pace";

// the usage levels (26.11.1): green under 50 %, amber 50–79, red 80–94, crimson from 95 (a full limit included)
const level = (p: number) => (p >= 95 ? "#eb445b" : p >= 80 ? "#ef4444" : p >= 50 ? "#f59e0b" : "#22c55e");
const dayWords = (min: number) => { const d = Math.round(min / 1440); return d === 1 ? "1 day" : `${d} days`; };
const short = (min: number) => (min >= 1440 ? dayWords(min) : min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`);

// `none`: no number to show (the numbers held back): "–" in the secondary colour, an empty meter, no reset words, no pace
// chip or marker (PanelDesigns.swift with a nil percent and no reset)
type L = { name: string; title: string; p: number; left: number; elapsed: number; none?: boolean; old?: boolean; pace?: { projected: number; reachesMin?: number } };
/** Time gone (after 26.12.0, TimeGone.swift): how a surface draws how much of a limit's window has gone, Mark (a white tick across
 *  the usage bar) or Bar (a thin bar above it). The dashboard cards and the widget choose it (Mark as built); every other
 *  limit bar carries the tick (`markAt`). `pace`: the card's Glow bars show where the limit is heading (the pace tick and its words). */
export type TimeGone = "mark" | "bar";
export type DrawOpts = { tg?: TimeGone; pace?: boolean };
type Draw = (l: L, large: boolean, o: DrawOpts) => string;
// Where each limit is heading at its present rate (LimitHistory.pace: the percent at the reset, and when it would reach 100%):
// the demo's own figures, as the app works them out from the percent log. Not for Fable's own limit, a full limit or the
// first hours after a reset.
const PACE: Partial<Record<AccountId, Record<string, { projected: number; reachesMin?: number }>>> = {
  home: { "5-hour": { projected: 61 }, Week: { projected: 34 } },
  work: { Week: { projected: 78 } },
  side: { "5-hour": { projected: 31 }, Week: { projected: 112, reachesMin: 2 * 1440 + 400 } },
};
/** "100% by Fri 06:20" (fills before the reset), "100% at reset", "≈61% at reset" (LimitJumpWords.pace); red when over. */
export function paceWords(m: { projected: number; reachesMin?: number }, now = new Date()) {
  const over = m.projected >= 100;
  if (over) return { over, words: m.reachesMin != null ? `100% by ${whenWords(new Date(now.getTime() + m.reachesMin * 60000), now)}` : "100% at reset" };   // words: SEO (the app's, LimitJumpWords.pace)
  return { over, words: `≈${Math.round(Math.min(m.projected, 99.4))}% at reset` };   // words: SEO (the app's, LimitJumpWords.pace)
}
/** "31% of the window gone" (TimeGoneWords.gone). */
export const goneWords = (e: number) => `${e}% of the window gone`;   // words: SEO (the app's, TimeGoneWords)
/** The share of the window gone when a limit's bar carries the time-gone mark (TimeGoneMarkRule), else null: none for old numbers,
 *  no number, a limit that is full, the window's first percent or a window that is over. One rule for every bar. */
export { markAt };
/** The time-gone mark across a bar `barH` px high (TimeGoneMark): a capsule 1.5 wide, white at .9, kept inside the bar's ends, standing 2 px
 *  past the bar's top and bottom (1.5 px for a bar under 4 px), while the pace tick stays inside the bar. Unless the words under the
 *  bar already say it (`label` false), it says "31% of the window gone" to a screen reader. */
export function markHTML(e: number | null, barH: number, label = true) {
  if (e == null) return "";
  const ov = markOverhang(barH);
  return `<b class="pn-mark" style="left:clamp(.75px, ${e}%, calc(100% - .75px));top:-${ov}px;bottom:-${ov}px"${label ? ` role="img" aria-label="${goneWords(e)}"` : ""}></b>`;
}
/** The chip's verdict (PaceVerdict.of): none for a full limit or the window's first percent; ±10 points is on pace. */
export function verdict(p: number, elapsed: number): [string, string] | null {
  if (p >= 100 || elapsed < 1) return null;
  const d = p - elapsed;
  return d > 10 ? ["ahead of pace", "red"] : d < -10 ? ["room to spare", "green"] : ["on pace", "gray"];   // words: SEO (the app's, PaceVerdict)
}
/** The thin Time gone bar (TimeGoneBar): 3 high, ink at 50% on a track of 7%, neutral at every level, no glow. */
const tgBar = (e: number) => `<div class="tg-bar"><i style="width:${e}%"></i></div>`;
/** Whether a profile's Fable row shows: its plan has Fable's own weekly limit and Profile ▸ Fable's limit is on (the
 *  switch is in this browser's prefs; prefs.ts publishes it on window, as panelView can't import prefs). */
export function fableShown(id: AccountId) {
  const a = accounts.find((x) => x.id === id)!;
  if (a.fable == null) return false;
  const shown = typeof window !== "undefined" ? (window as any).clShowFable?.[id] : undefined;
  return shown !== false;
}
function limits(id: AccountId): L[] {
  const a = accounts.find((x) => x.id === id)!;
  const ls: L[] = [
    { name: "5-hour", title: "5-hour session", p: a.five, left: a.fiveLeftMin, elapsed: Math.round((1 - a.fiveLeftMin / 300) * 100), pace: a.five < 100 ? PACE[id]?.["5-hour"] : undefined },
    { name: "Week", title: "Week", p: a.week, left: a.weekLeftMin, elapsed: Math.round((1 - a.weekLeftMin / 10080) * 100), pace: a.week < 100 ? PACE[id]?.Week : undefined },
  ];
  // 26.11.0: Fable's own weekly limit, a third row ("Fable · week" in the large panel); it never takes the full box
  if (fableShown(id)) ls.push({ name: "Fable", title: "Fable · week", p: a.fable!, left: a.fableLeftMin, elapsed: Math.round((1 - a.fableLeftMin / 10080) * 100) });
  // old numbers show no pace and no time gone
  return a.oldMin != null ? ls.map((l) => ({ ...l, old: true, pace: undefined })) : ls;
}
// (The Credits bar, CreditsBarView, is the menu bar menu's own: data/menubar.ts. The card, the Dock panels and the Switch page's
// IN USE box draw the Credits row below.)

// ── The Credits row (after 26.12.0, CreditsRowView): a third row in the card's own look ───────────────────────────────────
type CRow = NonNullable<ReturnType<typeof creditsRow>>;
const crTone = (t: string) => (t === "grey" ? "var(--muted)" : t === "slate" ? CREDITS_ROW_COLORS.slate : t === "amber" ? CREDITS_ROW_COLORS.amber : CREDITS_ROW_COLORS.red);
/** The row for a profile, or null: credits off. A plan limit full now (any of the three) is what makes them "in use". */
function crRowOf(id: AccountId): CRow | null {
  const a = accounts.find((x) => x.id === id)!;
  return creditsRow(a.creditsOn, limits(id).some((l) => l.p >= 100));
}
/** "Credits" with its lamp: amber and breathing while in use, red and steady once used up, none while the plan pays. */
const crName = (r: CRow, cls: string) => `<span class="${cls} cr-name">${r.lamp ? `<i class="cr-lamp ${r.lamp}"></i>` : ""}${CREDITS_ROW_WORDS.title}</span>`;
const crBarColor = (r: CRow) => crTone(r.barTone);
function crSegs(r: CRow, h: number) {
  const br = creditsBreathing(r);
  return `<div class="pn-segs" style="height:${h}px">${Array.from({ length: 12 }, (_, i) => {
    const f = r.percent == null ? 0 : creditsFill(r.percent, i), c = crTone(creditsSegmentTone(r, i));
    const lit = f >= 1 ? `background:${c}` : f > 0 ? `background:linear-gradient(90deg, ${c} ${Math.round(f * 100)}%, transparent ${Math.round(f * 100)}%)` : "";
    return `<i${br && br.index === i ? ' class="cr-breathe"' : ""}${lit ? ` style="${lit}${r.spending ? `;box-shadow:0 0 5px ${c}80` : ""}"` : ""}></i>`;
  }).join("")}</div>`;
}
/** The row in the look `design`: a bar (Glow, Pace), twelve segments, a third ring, a third number. Under a full limit it
 *  goes across the whole card (creditsUnderHTML). */
function crRowHTML(r: CRow, design: Design, large: boolean) {
  const words = `<span class="pn-sub cr-words" style="color:${crTone(r.wordsTone)}">· ${r.words}</span>`;
  const amount = `<b class="pn-pct" style="color:${crTone(r.tone)};font-size:${large ? 15 : 13}px">${r.amount}</b>`;
  const cap = r.capWords ? `<span class="pn-sub cr-cap">${r.capWords}</span>` : "";
  const head = `<div class="pn-row">${crName(r, `pn-name strong${large ? "" : " sm"}`)}${words}<span class="spacer"></span>${cap}${amount}</div>`;
  const attrs = `class="pn-lim credits-row" title="${r.help}" data-credits-state="${r.state}"`;
  if (design === "rings") {
    const d = large ? 96 : 66, w = large ? 10 : 7, rr = (d - w) / 2, c = 2 * Math.PI * rr, col = crBarColor(r);
    return `<div class="pn-ring credits-row" title="${r.help}" data-credits-state="${r.state}"><svg width="${d}" height="${d}" viewBox="0 0 ${d} ${d}">` +
      `<circle cx="${d / 2}" cy="${d / 2}" r="${rr}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="${w}"/>` +
      `<circle cx="${d / 2}" cy="${d / 2}" r="${rr}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(c * (r.percent ?? 0)) / 100} ${c}" transform="rotate(-90 ${d / 2} ${d / 2})"/>` +
      `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="${crTone(r.tone)}" font-size="${large ? 14 : 11}" font-weight="700">${r.amount}</text></svg>` +
      `${crName(r, "pn-ring-name")}<div class="pn-sub cr-words">${r.capWords ?? r.words}</div></div>`;
  }
  if (design === "numbers") {
    return `<div class="pn-num credits-row" title="${r.help}" data-credits-state="${r.state}">${crName(r, "pn-sub strong")}` +
      `<div class="pn-big" style="color:${crTone(r.tone)}"><b style="font-size:${large ? 32.8 : 23.4}px">${r.amount}</b></div>` +
      `<div class="pn-bar" style="height:4px">${r.percent == null ? "" : `<i style="width:${r.percent}%;background:${crBarColor(r)}"></i>`}</div>` +
      `<div class="pn-sub cr-words">${r.capWords ?? r.words}</div></div>`;
  }
  if (design === "segments") return `<div ${attrs}>${head}${crSegs(r, large ? 11 : 9)}</div>`;
  // the bar (CreditsMeter): in use amber, past 80% of the cap near it red beyond that point; not in use slate grey; all red once used
  // up; it glows unless the plan pays. Pace's bars are 8 / 10 px high with 4 px above and below (CreditsRowView).
  const h = design === "pace" ? (large ? 10 : 8) : large ? 9 : 7, base = crTone(r.barTone), col = base;
  const split = r.state === "nearCap" && r.percent != null && r.percent > CREDITS_NEAR_FROM;
  const fill = split ? `linear-gradient(90deg, ${base} 0 ${(CREDITS_NEAR_FROM / r.percent!) * 100}%, ${crTone("red")} ${(CREDITS_NEAR_FROM / r.percent!) * 100}% 100%)` : base;
  const bar = r.percent == null ? "" : `<div class="pn-bar" style="height:${h}px"><i class="${r.spending ? "cr-breathe-bar" : ""}" style="width:${r.percent}%;background:${fill};${r.dimmed ? "" : `box-shadow:0 0 8px ${col}`}"></i></div>`;
  return `<div ${attrs}>${head}${design === "pace" && bar ? `<div style="padding:4px 0">${bar}</div>` : bar}</div>`;
}
/** The row across the whole card under a full limit's box (the FULL panel). */
const crUnderHTML = (r: CRow, design: Design, large: boolean) => `<div class="pn-limits credits-under${large ? " large" : ""}">${crRowHTML(r, design === "rings" || design === "numbers" ? "glow" : design, large)}</div>`;

const pct = (l: L, size: number) => l.none
  ? `<b class="pn-pct none" style="font-size:${size}px">–</b>`
  : `<b class="pn-pct" style="color:${level(l.p)};font-size:${size}px">${l.p}%</b>`;
const bar = (l: L, h: number, glow = true) => `
  <div class="pn-bar" style="height:${h}px"><i style="width:${l.none ? 0 : l.p}%;background:${level(l.p)};${glow && !l.none ? `box-shadow:0 0 8px ${level(l.p)}` : ""}"></i>${markHTML(markAt(l.p, l.elapsed, l), h)}</div>`;
const resets = (l: L, large: boolean) => `<div class="pn-sub">${l.none ? "&nbsp;" : `${large ? "Resets" : "resets"} in ${short(l.left)}`}</div>`;

const glow: Draw = (l, large, o) => {
  // on the dashboard card (o.pace): where the limit is heading, as a short tick over the bar and its words after the reset
  const pm = o.pace && !l.none ? l.pace : undefined, pw = pm ? paceWords(pm) : null;
  const tick = pm ? `<b class="pn-ptick${pw!.over ? " over" : ""}" style="left:${Math.min(Math.max(pm.projected, 0), 100)}%"></b>` : "";
  const b = bar(l, large ? 9 : 7).replace(/<\/div>\s*$/, `${tick}</div>`);
  const line = pw ? `<div class="pn-sub">${large ? "Resets" : "resets"} in ${short(l.left)} · <span class="${pw.over ? "pn-over" : ""}">${pw.words}</span></div>` : resets(l, large);
  return `<div class="pn-lim"><div class="pn-row"><span class="pn-name${large ? "" : " sm"}">${large ? l.title : l.name}</span>${pct(l, large ? 15 : 13)}</div>${b}${line}</div>`;
};
function ring(l: L, large: boolean) {
  const d = large ? 96 : 66, w = large ? 10 : 7, r = (d - w) / 2, c = 2 * Math.PI * r, p = l.none ? 0 : l.p;
  return `<div class="pn-ring"><svg width="${d}" height="${d}" viewBox="0 0 ${d} ${d}">
    <circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="${w}"/>
    <circle cx="${d / 2}" cy="${d / 2}" r="${r}" fill="none" stroke="${level(p)}" stroke-width="${w}" stroke-linecap="round"
      stroke-dasharray="${(c * p) / 100} ${c}" transform="rotate(-90 ${d / 2} ${d / 2})" style="filter:drop-shadow(0 0 4px ${level(p)}80)"/>
    <text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" fill="#fff" font-size="${large ? 21 : 15}" font-weight="700">${l.none ? "–" : `${l.p}%`}</text>
  </svg><b class="pn-ring-name">${l.name}</b>${resets(l, large)}</div>`;
}
function number(l: L, large: boolean) {
  return `<div class="pn-num"><span class="pn-sub strong">${l.name}</span>
    <div class="pn-big${l.none ? " none" : ""}" style="${l.none ? "" : `color:${level(l.p)}`}"><b style="font-size:${large ? 42 : 30}px">${l.none ? "–" : l.p}</b><span style="font-size:${large ? 20 : 15}px">%</span></div>
    ${bar(l, 4, false)}${resets(l, large)}</div>`;
}
/** How many of the 12 segments light: the nearest, but anything above 0 % lights the first one (app build 238). */
export const segLit = (p: number) => (p > 0 ? Math.max(1, Math.round((p / 100) * 12)) : 0);
const segments: Draw = (l, large, o) => {
  const lit = l.none ? 0 : segLit(l.p);
  const segs = Array.from({ length: 12 }, (_, i) => {
    const zone = ((i + 1) / 12) * 100, c = zone >= 95 ? "#eb445b" : zone > 80 ? "#ef4444" : zone > 50 ? "#f59e0b" : "#22c55e";
    return i < lit ? `<i style="background:${c};box-shadow:0 0 5px ${c}80"></i>` : "<i></i>";
  }).join("");
  const h = large ? 11 : 9;
  // on the dashboard cards and the widget it shows time gone too (the surface's Time gone), laid out as Pace bars are
  if (o.tg && !l.none) return timed(l, large, o.tg, h, (mark) => `<div class="pn-segs" style="height:${h}px">${segs}${mark}</div>`);
  return `<div class="pn-lim"><div class="pn-row"><span class="pn-name strong${large ? "" : " sm"}">${large ? l.title : l.name}</span>${l.none ? "" : `<span class="pn-sub">· in ${short(l.left)}</span>`}<span class="spacer"></span>${pct(l, large ? 15 : 13)}</div>
    <div class="pn-segs" style="height:${h}px">${segs}${markHTML(markAt(l.p, l.elapsed, l), h)}</div></div>`;
};
/** A limit that shows time gone (PanelDesigns.timed): its name, the chip and the percent, the bar with the time on it (a thin
 *  bar above it or the tick across it), and the words under. */
function timed(l: L, large: boolean, style: TimeGone, h: number, bar: (mark: string) => string) {
  // old numbers show no time bar, no mark and no chip (the bar's room stays, so cards side by side keep their rows level)
  const v = l.old ? null : verdict(l.p, l.elapsed), full = l.p >= 100, none = full || !!l.old;
  // (the words under the bar say "31% of the window gone", so the mark carries no label of its own)
  const mark = style === "mark" ? markHTML(markAt(l.p, l.elapsed, l), h, false) : "";
  const body = style === "bar" ? `<div class="tg-wrap">${none ? '<div class="tg-bar none"></div>' : tgBar(l.elapsed)}${bar("")}</div>` : `<div style="padding:4px 0">${bar(mark)}</div>`;
  const line = full ? `full · ${backWords(l.left)}` : l.old ? `resets in ${short(l.left)}` : `resets in ${short(l.left)} · ${goneWords(l.elapsed)}`;   // words: SEO (the app's, PanelDesigns.timeLine)
  return `<div class="pn-lim"><div class="pn-row"><span class="pn-name strong${large ? "" : " sm"}">${large ? l.title : l.name}</span>${v ? `<span class="pn-chip ${v[1]}">${v[0]}</span>` : ""}<span class="spacer"></span>${pct(l, large ? 15 : 13)}</div>${body}<div class="pn-sub small">${line}</div></div>`;
}
const pace: Draw = (l, large, o) => {
  if (l.none) return `<div class="pn-lim"><div class="pn-row"><span class="pn-name strong${large ? "" : " sm"}">${large ? l.title : l.name}</span><span class="spacer"></span>${pct(l, large ? 15 : 13)}</div><div style="padding:4px 0">${bar(l, large ? 10 : 8, true)}</div></div>`;
  const h = large ? 10 : 8;
  return timed(l, large, o.tg ?? "mark", h, (mark) => `<div class="pn-bar" style="height:${h}px"><i style="width:${l.p}%;background:${level(l.p)};box-shadow:0 0 8px ${level(l.p)}"></i>${mark}</div>`);
};

/** The app's sample figures for the General settings preview: 34 % of the 5-hour limit, 61 % of the week. */
const sample: L[] = [
  { name: "5-hour", title: "5-hour session", p: 34, left: 192, elapsed: 36 },
  { name: "Week", title: "Week", p: 61, left: 3 * 1440, elapsed: 57 },
];

/** The limits part of a panel in one design (`"sample"`: the app's sample figures, for the card style preview; `none`:
 *  the profile's limits with no numbers, as while they are held back). */
export function limitsHTML(id: AccountId | "sample", design: Design, large: boolean, none = false, o: DrawOpts & { credits?: boolean } = {}) {
  // `credits` (the card and the Dock panels, after 26.12.0): the Credits row too, a third row in this look while credits are on
  const row = o.credits && id !== "sample" ? crRowOf(id) : null;
  const draw: Draw = { glow, rings: ring, numbers: number, segments, pace }[design];
  if (none && id !== "sample") {
    const ls = limits(id).map((l) => ({ ...l, none: true }));
    const cls = design === "rings" ? "pn-limits rings" : design === "numbers" ? "pn-limits numbers" : "pn-limits";
    return `<div class="${cls}${large ? " large" : ""}${ls.length > 2 ? " three" : ""}">${ls.map((l) => draw(l, large, {})).join("")}</div>`;
  }
  if (id !== "sample" && fullLimit(id)) return fullHTML(id, design, row, large);
  const ls = id === "sample" ? sample : limits(id);
  const cls = design === "rings" ? "pn-limits rings" : design === "numbers" ? "pn-limits numbers" : "pn-limits";
  // three limits side by side (Fable's, or the Credits row) are drawn a size smaller in Rings and Numbers, as in the app
  const n = ls.length + (row ? 1 : 0);
  // old numbers (3 missed reads and 30 minutes): the bars hatched, the percents dimmed and semibold; no time gone, no chip, no pace
  const old = id !== "sample" && accounts.find((x) => x.id === id)?.oldMin != null;
  return `<div class="${cls}${old ? " old-numbers" : ""}${large ? " large" : ""}${n > 2 ? " three" : ""}${n > 3 ? " four" : ""}">${ls.map((l) => draw(l, large, { tg: o.tg, pace: o.pace && l.name !== "Fable" })).join("")}${row ? crRowHTML(row, design, large) : ""}</div>`;
}

/** Old numbers' amber line with its lamp, right under the bars (NumbersLine): the card, the Dock panels and the menu. "" for fresh numbers. */
export function numlineHTML(id: AccountId | "sample") {
  const a = id === "sample" ? undefined : accounts.find((x) => x.id === id);
  return a && a.oldMin != null ? `<p class="numline"><i aria-hidden="true"></i><span>${numbersWords(a)}</span></p>` : "";
}

/** A plan that ended (NoPlanWords): the Dock icon's tile drawn as the profile's label over "ended", laid over its picture (`size`:
 *  the picture's width, which the tile's type follows); the demo's Plan ended state, data/cardState.ts. */
export const endedTileHTML = (a: { id: string; label: string }, size: number) =>
  `<span class="ico-ended" aria-hidden="true" style="--s:${size}px;color:var(--acc-${a.id})">${a.label}<i>${NO_PLAN_WORDS.ended}</i></span>`;

export const designs: [Design, string][] = [["glow", "Glow"], ["rings", "Rings"], ["numbers", "Numbers"], ["segments", "Segments"], ["pace", "Pace"]];

// ── When a limit is full (100 %): the limits on the left and one box on the right, as the app's AtLimit.swift ──
/** "15:28" today, "Thu 09:00" within 6 days, "11 Nov" this year, "12 Jan 2027" another year (TimeWords.when). */
export function whenWords(d: Date, now = new Date()) {
  const day = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round(Math.abs(day(d) - day(now)) / 86400000);
  const hm = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const mon = d.toLocaleString("en-GB", { month: "short" }), wd = d.toLocaleString("en-GB", { weekday: "short" });
  return days === 0 ? hm : days <= 6 ? `${wd} ${hm}` : d.getFullYear() === now.getFullYear() ? `${d.getDate()} ${mon}` : `${d.getDate()} ${mon} ${d.getFullYear()}`;
}
/** "back at 15:28" today, else "back Thu 09:00", "back 11 Nov" (TimeWords.back); the demo counts from now. */
export function backWords(minLeft: number, now = new Date()) {
  const d = new Date(now.getTime() + minLeft * 60000);
  return (day0(d) === day0(now) ? "back at " : "back ") + whenWords(d, now);
}
const day0 = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
/** "19m", "1h 42m", "2d 19h", "16 days" (TimeWords.countdown). */
export const countdownWords = (m: number) => (m < 60 ? `${m}m` : m < 1440 ? `${Math.floor(m / 60)}h ${m % 60}m` : m < 8 * 1440 ? `${Math.floor(m / 1440)}d ${Math.floor((m % 1440) / 60)}h` : `${Math.floor(m / 1440)} days`);
/** The full limit that holds a profile back (of the full ones, the one that resets last), or none. */
export function fullLimit(id: AccountId) {
  // Fable's limit never holds a profile back (the other models still work), so only the 5-hour and weekly limits count
  const ls = limits(id).filter((l) => l.p >= 100 && l.name !== "Fable").sort((a, b) => b.left - a.left);
  if (!ls.length) return null;
  return { name: ls[0].name, other: ls[1]?.name, left: ls[0].left };
}
/** Where "Use a week reset…" shows for a profile now (data/weekReset.mjs): the menu bar menu's item (from 95% of the week
 *  and while it's full) and the card's and the Dock panel's key (while the week is full), only while Claude Code offers
 *  week resets on its folder. */
export function weekResetFor(id: AccountId) {
  const a = accounts.find((x) => x.id === id)!, f = fullLimit(id);
  const o = { week: a.week, weekFull: !!f && (f.name === "Week" || f.other === "Week"), offered: a.weekResets };
  return { inMenu: weekResetInMenu(o), asKey: weekResetAsKey(o) };
}
function fullHTML(id: AccountId, design: Design, row: CRow | null = null, large = false) {
  const f = fullLimit(id)!;
  const rows = limits(id).map((l) => {
    const hot = l.p >= 100;
    const words = hot ? (l.name === f.name ? "full" : `full · resets ${whenWords(new Date(Date.now() + l.left * 60000))}`) : `in ${short(l.left)}`;
    const meter = design === "segments"
      ? `<div class="pn-segs fl-segs">${Array.from({ length: 12 }, (_, i) => { const z = ((i + 1) / 12) * 100, c = z >= 95 ? "#eb445b" : z > 80 ? "#ef4444" : z > 50 ? "#f59e0b" : "#22c55e"; return i < segLit(l.p) ? `<i style="background:${c};box-shadow:0 0 5px ${c}80"></i>` : "<i></i>"; }).join("")}${markHTML(markAt(l.p, l.elapsed, l), 7)}</div>`
      : bar(l, 6, true);
    return `<div class="fl-row"><div class="fl-name"><b>${l.name}</b><span class="${hot ? "fl-hot" : ""}">${words}</span></div>${meter}${pct(l, 12.5)}</div>`;
  }).join("");
  const title = `${f.name} full${f.other ? ` · ${f.other} too` : ""}`;
  // the Credits row goes across the whole card, under the limits and the box; the box's last line says "on credits" (amber)
  // or "credits used up" (red) (Credits.swift CreditsRow.panelLine)
  const cl = row?.panelLine ? `<span class="fl-credits ${row.panelLine.tone}">${row.panelLine.text}</span>` : "";
  return `<div class="fl"><div class="fl-rows">${rows}</div><div class="fl-box"><b class="fl-title">${title}</b><span class="fl-in"><small>in</small> ${countdownWords(f.left)}</span><span class="fl-back" data-back-min="${f.left}">${backWords(f.left)}</span>${cl}</div></div>${row ? crUnderHTML(row, design, large) : ""}`;
}

/** The profile's two limits as a dashboard card draws them: the small panel design, one for every card; while a
 *  limit is full, the limits on the left and the box saying when it's back on the right. Under them, while credits are
 *  on, the Credits row. The card's Time gone (`tg`, Mark as built) and, on Glow bars, the pace tick and its words. A standby
 *  account is never read, so the card shows none. */
export function cardLimitsHTML(id: AccountId, design: Design, tg: TimeGone = "mark") {
  // (under them: old numbers' amber line, Claude's status line and the week's jump line sit in the card's own slots, AccountCard.astro)
  return `<div class="card-limits" data-card-limits="${id}" data-design="${design}" role="group" aria-label="${cardLimitsLabel(id)}">${limitsHTML(id, design, false, false, { credits: true, tg, pace: true })}</div>`;
}
/** What the card's limits say to a screen reader: their numbers, or (held back: `none`) that they show none. */
export function cardLimitsLabel(id: AccountId, none = false) {
  const a = accounts.find((x) => x.id === id)!;
  return none ? "5-hour limit and week: no numbers" : `5-hour limit ${a.five}% used, week ${a.week}% used`;
}

/** The compact panel a plain click on a Dock icon shows for a few seconds (Details.swift CompactView): the profile's light
 *  and name, its plan, the limits in the chosen design. No address: the details panel has the account line. */
export function panelHTML(id: AccountId, design: Design, opts: { name?: string; note?: string } = {}) {
  const a = accounts.find((x) => x.id === id)!;
  const name = opts.name ?? a.name;
  const head = `<div class="pn-head small"><i class="pled" style="--c:${a.color}" aria-hidden="true"></i><b>Claude ${escapeHTML(name)}</b><span class="pn-plan">${a.plan}</span></div>`;   // the profile's light (26.11.81, ProfileLED)
  return `<div class="pn">${head}${limitsHTML(id, design, false, false, { credits: true })}${numlineHTML(id)}<div class="pn-sub pn-note">${opts.note ?? ""}</div></div>`;
}

/** The details panel (Details.swift DetailsView: double-click or ⌥-click on the Dock icon, or a click with Click set to
 *  Details panel), as the app draws it today: the icon, the profile's light and name, the account line (the account in
 *  use with its lamp; the address is the blurred stand-in while Show emails is off, AccountValue), the "<Plan> plan"
 *  capsule, the limits, then the keys: Claude, Dashboard and the gear, with the age under them. In the split (data/split.ts,
 *  as the approved sketch 97ebf0a draws it, "the card's language, compact keys only") the TERMINAL | APP badge sits beside the name, the account line
 *  names whose numbers they are (Terminal's account · Terminal), the amber line links to Settings ▸ Accounts, the window
 *  key is the card's amber Show window and a compact Sign in signs Terminal in to the window's account. */
export function detailsHTML(id: AccountId, design: Design, opts: { name?: string; icon?: string; open: boolean; split: boolean }) {
  const a = accounts.find((x) => x.id === id)!;
  const name = opts.name ?? a.name, split = opts.split;
  const line = split
    ? `<i class="lamp amber"></i><span class="addr">${emailHTML(TERMINAL.email)}</span><span class="pn-tag">· ${SPLIT_WORDS.terminal}</span>`   // words: SEO (v26.11.88)
    : `<i class="lamp"></i><span class="addr">${emailHTML(a.email)}</span>`;
  const head = `<div class="pn-head"><span class="ico" data-ico="${id}"><img src="${opts.icon ?? a.icon}" data-acc-icon="${id}" alt="" width="52" height="52"></span>` +
    `<div class="pn-who"><div class="pn-title"><i class="pled" style="--c:${a.color}" aria-hidden="true"></i><span>Claude ${escapeHTML(name)}</span>${split ? twoNamesBadgeHTML("terminal") : ""}</div>` +
    `<div class="pn-acc">${line}</div>` +
    // the plan capsule under the account line, as the app draws it today (Details.swift); the sketch's split has none
    (split ? "" : `<span class="pn-plan">${a.plan} plan</span>`) + `</div>` +
    `<button type="button" class="pn-close" data-details-close aria-label="Close" title="Close">✕</button></div>`;
  // the window key: outside the split the app's "Claude" key, its LED in the profile's colour (Details.swift on main and
  // feat/two-names); in the split the sketch's amber Show window / Open window, its lamp lit while the window is open
  const tint = `style="--tint:var(--acc-${a.id}-rgb, ${rgbOf(a.hex)})" data-open-desktop="${id}" title="Open Claude for this profile"`;
  const win = split
    ? `<button type="button" class="pill small tint ${a.tint}${opts.open ? "" : " unlit"} amberk" ${tint}>${opts.open ? "Show window" : "Open window"}</button>`
    : `<button type="button" class="pill small tint ${a.tint}" ${tint}>Claude</button>`;   // words: SEO (the app's)
  const keys = `<div class="acc-actions pn-keys">${win}` +
    (split ? `<button type="button" class="pill small" data-details-signin="${id}" title="Sign Terminal in to the Claude app's account">${SPLIT_WORDS.panelKey}</button>` : "") +   // words: SEO (v26.11.88)
    `<a class="pill small" href="/dashboard/">Dashboard</a>` +
    // the week full (26.12.0, Details.swift): Use reset, Claude Code's /limit-reset weekly in Terminal, a compact green key
    (!split && weekResetFor(id).asKey ? `<button type="button" class="pill small greenk" data-week-reset="${id}" title="${WEEK_RESET_WORDS.help}">${WEEK_RESET_WORDS.key}</button>` : "") +
    `<span class="spacer"></span>` +
    `<a class="pill small pn-gear" href="/settings/" data-profile-settings="${id}" title="Settings…" aria-label="Profile settings">⚙︎</a></div>`;
  const limits = split ? limitsHTML("sample", design, true) : limitsHTML(id, design, true, false, { credits: true });
  return `<div class="pn large${split ? " split" : ""}">${head}${limits}${split ? "" : numlineHTML(id)}${split ? windowLineHTML(id) : ""}${keys}<div class="pn-sub pn-upd">${updatedLine(a)}</div></div>`;
}
