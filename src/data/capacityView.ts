// The Dashboard's Capacity card, drawn (cl_audit after 26.12.0: Modules/audit_ui/CapacityCard.swift, CapacityChartView.swift,
// CapacityTopPanel.swift). Three forms of the one value (data/capacity.ts): the whole card (top of the Dashboard, above the
// usage history, and the pop-up the others open), the short first card, and the top panel. The timeline is an SVG drawn at the
// width it has (the app's chart is a Canvas at its own width: text is 10 pt, never scaled), so it is drawn again when the
// width changes (dashboard.astro). Colours are the face's: app.css and faces.css set them on .capcard.
import type { Card, Chart, Pt, Run } from "./capacity";
import { emailHTML, emailText } from "./emails";
import { money } from "./billing";

export type Measure = (text: string, bold?: boolean) => number;
/** The width of a 10 px label before the browser can measure it (the server's guess; the page measures and draws again). */
export const guess: Measure = (s, bold) => s.length * (bold ? 5.7 : 5.3);

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const r1 = (n: number) => Math.round(n * 10) / 10;
/** A profile named by an address (the app's `hides`): drawn as the blurred stand-in in the list, said as "hidden address" in a sentence and the chart. */
const hides = (n: string) => n.includes("@");
export const nameHTML = (n: string) => (hides(n) ? `<span class="addr">${emailHTML(n)}</span>` : esc(n));
/** The same in a sentence that has no click (the launcher's block, the widget): "hidden address" while addresses are hidden (the app's words). */
export const nameWordsHTML = (n: string) => (hides(n) ? emailHTML(n) : esc(n));
const nameText = (n: string) => (hides(n) ? emailText(n) : n);

// ── Sentences made of runs ───────────────────────────────────────────────────────────────────────────────────────────
/** `names`: how a name is drawn: the card's own (a click shows a hidden address) or plain words. */
export function runsHTML(runs: Run[], names: (n: string) => string = nameHTML) {
  return runs.map((r) => {
    const t = r.k === "name" ? names(r.t) : esc(r.t);
    return r.k === "strong" ? `<b>${t}</b>` : r.k === "good" ? `<span class="cap-good">${t}</span>` : r.k === "caution" ? `<span class="cap-warn">${t}</span>` : r.k === "muted" ? `<span class="cap-mu">${t}</span>` : t;
  }).join("");
}

// ── The timeline ─────────────────────────────────────────────────────────────────────────────────────────────────────
type Rect = { x: number; y: number; w: number; h: number };
type Seg = [number, number, number, number];
type Obstacles = { segments: Seg[]; verticals: number[]; boxes: Rect[] };

/** Where the words over a chart go: two rows, a reset that brings capacity back first (CapacityTickRows.place). */
function placeTicks(items: { x: number; width: number; full: boolean }[], w: number, gap = 8) {
  const taken: [number, number][][] = [[], []];
  const out: ({ row: number; left: number } | null)[] = items.map(() => null);
  const order = items.map((_, i) => i).sort((a, b) => (items[a].full !== items[b].full ? (items[a].full ? 1 : -1) : items[a].x - items[b].x));
  for (const i of order) {
    const it = items[i];
    const left = Math.min(Math.max(it.x - it.width / 2, 0), Math.max(w - it.width, 0));
    const box: [number, number] = [left - gap / 2, left + it.width + gap / 2];
    for (const r of it.full ? [1, 0] : [0, 1]) {
      if (taken[r].some((t) => t[0] <= box[1] && box[0] <= t[1])) continue;
      taken[r].push(box); out[i] = { row: r, left }; break;
    }
  }
  return out;
}
function segmentMeets(a: [number, number], b: [number, number], r: Rect) {
  let t0 = 0, t1 = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - r.x], [dx, r.x + r.w - a[0]], [-dy, a[1] - r.y], [dy, r.y + r.h - a[1]]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const t = q / p;
    if (p < 0) { if (t > t1) return false; t0 = Math.max(t0, t); } else { if (t < t0) return false; t1 = Math.min(t1, t); }
  }
  return t0 <= t1;
}
const hits = (rect: Rect, o: Obstacles) => {
  const box = { x: rect.x - 1, y: rect.y - 1, w: rect.w + 2, h: rect.h + 2 };
  if (o.boxes.some((b) => b.x < box.x + box.w && box.x < b.x + b.w && b.y < box.y + box.h && box.y < b.y + b.h)) return true;
  if (o.verticals.some((v) => v >= box.x && v <= box.x + box.w)) return true;
  return o.segments.some((s) => segmentMeets([s[0], s[1]], [s[2], s[3]], box));
};
/** Where a label of a horizontal line sits so that no line runs through it (CapacityLabelFit.place). */
function placeLabel(texts: string[], lineY: number, w: number, top: number, base: number, measure: Measure, avoid: Obstacles) {
  for (let n = 0; n < texts.length; n++) {
    const tw = measure(texts[n]);
    const sides = n === 0 && texts.length > 1 ? [false] : [false, true];
    for (const trailing of sides) for (const above of [true, false]) {
      const cy = lineY + (above ? -7 : 7);
      const rect = { x: trailing ? w - 2 - tw : 2, y: cy - 6, w: tw, h: 12 };
      if (rect.x < 0 || rect.x + rect.w > w || rect.y < 0 || rect.y + rect.h > base) continue;
      if (!hits(rect, avoid)) return { text: texts[n], rect, trailing };
    }
  }
  return null;
}

// ── The payments under the axis (audit_ui CapacityPaymentRow.swift) ──────────────────────────────────────────────────────────────────
type PayItem = { x: number; name: string | null; price: number | null };
/** What payments cost together, in words: the sum of the known prices and what is left out of it ("$200 + 1 unpriced"); null when none has a price. */
export function payMoney(prices: (number | null)[]): string | null {
  const known = prices.filter((p): p is number => p != null);
  if (!known.length) return null;
  const missing = prices.length - known.length;
  return money(known.reduce((a, b) => a + b, 0)) + (missing > 0 ? ` + ${missing} unpriced` : "");
}
/** The words of one or more payments: "Work $200", "Work, Main $400"; with no price "Work renews"; with no name "$200". */
export function payWords(names: string[], prices: (number | null)[], withNames = true): string {
  const m = payMoney(prices), who = names.join(", ");
  if (!withNames || !who) return m ?? (prices.length === 1 ? "renews" : `${prices.length} renewals`);
  return who + " " + (m ?? "renews");
}
/** The labels of the row, left to right: each centred at its tick (kept inside `reserved…w`), and any two that would touch (a `gap` between)
 *  one label that says both at their middle. Nothing is dropped and no two labels overlap; a label that does not fit gives up its names. */
export function placePayments(items: PayItem[], reserved: number, w: number, gap: number, measure: Measure) {
  type Label = { text: string; left: number; width: number };
  // (two on one x keep the order they came in, so "Work, Main" is never "Main, Work")
  const groups: PayItem[][] = items.map((it, i) => ({ it, i })).sort((a, b) => a.it.x - b.it.x || a.i - b.i).map((o) => [o.it]);
  const label = (g: PayItem[]): Label => {
    const names = g.flatMap((i) => (i.name ? [i.name] : [])), prices = g.map((i) => i.price), room = Math.max(w - reserved, 0);
    let text = payWords(names, prices, false);
    for (const withNames of [true, false]) { const t = payWords(names, prices, withNames); if (measure(t) <= room) { text = t; break; } }
    const wd = measure(text), x = g.reduce((a, b) => a + b.x, 0) / g.length;
    return { text, width: wd, left: Math.min(Math.max(x - wd / 2, reserved), Math.max(w - wd, reserved)) };
  };
  let labels = groups.map(label);
  for (let i = 1; i < groups.length;) {
    if (labels[i - 1].left + labels[i - 1].width + gap > labels[i].left) {
      groups[i - 1].push(...groups[i]); groups.splice(i, 1); labels.splice(i, 1);
      labels[i - 1] = label(groups[i - 1]); i = Math.max(i - 1, 1);
    } else i++;
  }
  return labels;
}
/** The pointer to the next payment beyond the window, the longest of its forms that fits: "Lab renews 21 Dec · $100 ›", "renews 21 Dec · $100 ›",
 *  "21 Dec · $100 ›", "21 Dec ›". */
export function pointerWords(next: NonNullable<Chart["next"]>, w: number, measure: Measure) {
  const m = payMoney(next.payments.map((p) => p.price)), tail = m ? " · " + m : "", who = next.payments.map((p) => nameText(p.name)).join(", ");
  const forms = [(who ? who + " " : "") + "renews " + next.day + tail + " ›", "renews " + next.day + tail + " ›", next.day + tail + " ›", next.day + " ›"];
  return forms.find((f) => measure(f) <= w) ?? forms[forms.length - 1];
}

/** The timeline at `w` px wide and `height` px tall: what was left (solid), now, what is expected at your pace (dashed), each reset at
 *  its time, one full compared plan, and what there'd be when every account is full (CapacityChartView.draw). */
export function chartSVG(c: Chart, w: number, height: number, measure: Measure = guess) {
  const payRow = c.renewals.length > 0 || c.next != null;   // the row under the day names: where money goes out
  const H = height - (payRow ? 0 : 12);
  const top = 30, base = H - (payRow ? 32 : 20);
  const peak = Math.max(...[...c.ceiling, ...c.future, ...c.past].map((p) => p.v), 0);
  const yMax = Math.max(peak, 100) * 1.06, span = Math.max(c.to - c.from, 1);
  const X = (at: number) => r1(w * Math.min(Math.max((at - c.from) / span, 0), 1));
  const Y = (v: number) => r1(base - (Math.min(Math.max(v, 0), yMax) / yMax) * (base - top));
  const path = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${X(p.at)} ${Y(p.v)}`).join("");
  const valueAt = (pts: Pt[], at: number) => {
    if (!pts.length || at < pts[0].at || at > pts[pts.length - 1].at) return null;
    let v = pts[0].v;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (at === a.at) v = a.v;
      if (at > a.at && at < b.at) return a.v + ((b.v - a.v) * (at - a.at)) / (b.at - a.at);
      if (at === b.at) v = b.v;
    }
    return v;
  };
  const nowX = X(c.now);
  const s: string[] = [];
  const text = (t: string, x: number, y: number, cls: string, anchor = "middle") =>
    s.push(`<text class="${cls}" x="${r1(x)}" y="${r1(y)}" text-anchor="${anchor}">${esc(t)}</text>`);

  // the resets: a line at their time (a full account's is drawn after the labels), and the words over them where they fit
  for (const t of c.ticks) if (t.kind !== "full") s.push(`<line class="cp-back" x1="${X(t.at)}" y1="${top}" x2="${X(t.at)}" y2="${base}"/>`);
  const labels = c.ticks.map((t) => `${nameText(t.name)} ${t.amount}`);
  const spots = placeTicks(c.ticks.map((t, i) => ({ x: X(t.at), width: measure(labels[i], t.kind !== "full"), full: t.kind === "full" })), w);
  const tickBoxes: Rect[] = [];
  c.ticks.forEach((t, i) => {
    const sp = spots[i]; if (!sp) return;
    const wd = measure(labels[i], t.kind !== "full"), y = 10 + sp.row * 12;
    text(labels[i], sp.left + wd / 2, y, t.kind === "full" ? "cp-t" : "cp-t cp-b cp-g", "middle");
    tickBoxes.push({ x: sp.left, y: y - 6, w: wd, h: 12 });
  });
  // what there'd be when every account is full, and one full compared plan (two when the scale reaches them)
  s.push(`<path class="cp-ceil" d="${path(c.ceiling)}"/>`);
  s.push(`<line class="cp-unit" x1="0" y1="${Y(100)}" x2="${w}" y2="${Y(100)}"/>`);
  const ceilTop = Math.max(...c.ceiling.map((p) => p.v), 0);
  const showTwo = ceilTop >= 200 && yMax > 205 && Math.abs(Y(200) - Y(ceilTop)) > 14;
  if (showTwo) s.push(`<line class="cp-unit cp-unit2" x1="0" y1="${Y(200)}" x2="${w}" y2="${Y(200)}"/>`);
  const avoid: Obstacles = { segments: [], verticals: [nowX, ...c.ticks.filter((t) => t.kind !== "full").map((t) => X(t.at))], boxes: [...tickBoxes] };
  for (const pts of [c.past, c.future, c.ceiling]) for (let i = 0; i + 1 < pts.length; i++) avoid.segments.push([X(pts[i].at), Y(pts[i].v), X(pts[i + 1].at), Y(pts[i + 1].v)]);
  const hline = (v: number): Seg => [0, Y(v), w, Y(v)];
  const label = (texts: string[], v: number, others: number[], cls: string) => {
    const o: Obstacles = { ...avoid, segments: avoid.segments.filter((g) => Math.abs(g[1] - Y(v)) > 0.5 || Math.abs(g[3] - Y(v)) > 0.5).concat(others.map(hline)) };
    const sp = placeLabel(texts, Y(v), w, top, base, measure, o);
    if (!sp) return;
    avoid.boxes.push(sp.rect);
    text(sp.text, sp.trailing ? sp.rect.x + sp.rect.w : sp.rect.x, sp.rect.y + 6, cls, sp.trailing ? "end" : "start");
  };
  label([c.unitLabel, c.unitLabel.split(" · ")[0]], 100, showTwo ? [200] : [], "cp-t cp-u");
  if (showTwo) label(["200%"], 200, [100], "cp-t cp-u cp-u2");
  if (ceilTop > 0 && Math.abs(Y(ceilTop) - Y(100)) > 14) label([c.ceilingLabel, c.ceilingLabel.split(" ")[0]], ceilTop, [100, ...(showTwo ? [200] : [])], "cp-t");
  // the dotted lines of the full accounts, broken where a label is
  for (const t of c.ticks) {
    if (t.kind !== "full") continue;
    const x = X(t.at);
    let y = top;
    const parts: string[] = [];
    const gaps = avoid.boxes.filter((b) => x >= b.x - 2 && x <= b.x + b.w + 2 && b.y + b.h > top && b.y < base).sort((a, b) => a.y - b.y);
    for (const g of gaps) { if (g.y - 1 > y) parts.push(`M${x} ${y}L${x} ${r1(g.y - 1)}`); y = Math.max(y, g.y + g.h + 1); }
    if (base > y) parts.push(`M${x} ${y}L${x} ${base}`);
    s.push(`<path class="cp-full" d="${parts.join("")}"/>`);
  }
  // what was (solid) and what is expected at your pace (dashed)
  const fill = (pts: Pt[], cls: string) => pts.length ? s.push(`<path class="${cls}" d="${path(pts)}L${X(pts[pts.length - 1].at)} ${base}L${X(pts[0].at)} ${base}Z"/>`) : 0;
  fill(c.past, "cp-fp"); fill(c.future, "cp-ff");
  if (c.past.length > 1) s.push(`<path class="cp-past" d="${path(c.past)}"/>`);
  if (c.future.length > 1) s.push(`<path class="cp-fut" d="${path(c.future)}"/>`);
  // now, and where a reset lands on the line
  s.push(`<line class="cp-now" x1="${nowX}" y1="${top}" x2="${nowX}" y2="${base}"/>`);
  const v0 = c.future[0]?.v ?? c.past[c.past.length - 1]?.v;
  if (v0 != null) s.push(`<circle class="cp-dot" cx="${nowX}" cy="${Y(v0)}" r="3"/>`);
  for (const t of c.ticks) {
    if (t.kind === "full") continue;
    const v = valueAt(c.future, t.at);
    if (v != null) s.push(`<circle class="cp-dot cp-g" cx="${X(t.at)}" cy="${Y(v)}" r="2.6"/>`);
  }
  // the axis: the days, now, and the payments
  s.push(`<line class="cp-axis" x1="0" y1="${base}" x2="${w}" y2="${base}"/>`);
  let dayEnd = -1000;
  const nowW = measure("now", true), nowAt = Math.min(Math.max(nowX, nowW / 2), w - nowW / 2);
  for (const d of c.days) {
    const wd = measure(d.text), x = X(d.at);
    if (!(Math.abs(x - nowAt) > (wd + nowW) / 2 + 6 && x - wd / 2 >= dayEnd + 6 && x + wd / 2 <= w)) continue;
    text(d.text, x, base + 11, "cp-t"); dayEnd = x + wd / 2;
  }
  text("now", nowAt, base + 11, "cp-t cp-b cp-i");
  // (CapacityPaymentRow) a payment in the window is a small tick on the axis with its label under the day names; labels that would touch
  // are one label that says both. With none in the window, the row's right edge points at the next billed one.
  if (c.renewals.length) {
    const y = base + 25, items = c.renewals.map((r) => ({ x: X(r.at), name: nameText(r.name), price: r.price }));
    text("Renews", 0, y, "cp-t", "start");
    for (const it of items) s.push(`<line class="cp-rtick" x1="${it.x}" y1="${base - 3}" x2="${it.x}" y2="${base + 2}"/>`);
    for (const l of placePayments(items, measure("Renews") + 10, w, 8, measure)) text(l.text, l.left + l.width / 2, y, "cp-t");
  } else if (c.next) {
    text(pointerWords(c.next, w, measure), w, base + 25, "cp-t cp-ptr", "end");
  }
  return `<svg class="cap-svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" role="img" aria-label="${esc(c.summary)}">${s.join("")}</svg>`;
}

/** The timeline without its words, for the top panel: one full compared plan, the days ahead at your pace, now and the resets. */
export function sparkSVG(c: Chart) {
  const W = 240, H = 34, peak = Math.max(...[...c.ceiling, ...c.future, ...c.past].map((p) => p.v), 0), yMax = Math.max(peak, 100) * 1.06;
  const X = (at: number) => r1((W * (at - c.from)) / Math.max(c.to - c.from, 1));
  const Y = (v: number) => r1(H - 2 - (Math.min(Math.max(v, 0), yMax) / yMax) * (H - 4));
  const path = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${X(p.at)} ${Y(p.v)}`).join("");
  const s = [`<line class="cp-unit" x1="0" y1="${Y(100)}" x2="${W}" y2="${Y(100)}"/>`];
  for (const t of c.ticks) if (t.kind !== "full") s.push(`<line class="cp-back" x1="${X(t.at)}" y1="1" x2="${X(t.at)}" y2="${H - 1}"/>`);
  if (c.past.length > 1) s.push(`<path class="cp-past" d="${path(c.past)}"/>`);
  if (c.future.length > 1) s.push(`<path class="cp-fut" d="${path(c.future)}"/>`);
  s.push(`<line class="cp-now" x1="${X(c.now)}" y1="1" x2="${X(c.now)}" y2="${H - 1}"/>`);
  return `<svg class="cap-spark-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${s.join("")}</svg>`;
}

// ── The forms ────────────────────────────────────────────────────────────────────────────────────────────────────────
/** The widths the server draws the timeline at before the page measures its own: the card's wide column, the short form's. */
export const CHART_W = { full: 520, short: 300 };
export const CHART_H = { full: 176, short: 128 };

const headline = (c: Card, split: boolean) => {
  if (c.allOff) return `<div class="cap-head"><span class="cap-msg"><b>Every account is switched off</b><span>Turn one on again in Settings ▸ General ▸ Billing.</span></span></div>`;
  if (c.total == null) return `<div class="cap-head"><span class="cap-msg"><b>Nothing to add up yet</b><span>Each account below says why it isn't counted.</span></span></div>`;
  const words = split ? c.totalWords.flatMap((w) => w.split(" · ")) : c.totalWords;
  return `<div class="cap-head"><b class="cap-total">${esc(c.total)}</b><span class="cap-words">${words.map((w) => `<span>${esc(w)}</span>`).join("")}</span></div>`;
};
const chartWin = (c: Card, form: "full" | "short") =>
  c.chart ? `<div class="cap-win cap-chartwin"><div class="cap-chart" data-cap-chart="${form}">${chartSVG(c.chart, CHART_W[form], CHART_H[form])}</div></div>` : "";

/** A row of the accounts list, on two lines (build 2088): the name, the bar and what it adds; then the plan word with the reset (or why it
 *  isn't counted) on the left, and the renewal, the tag or "Paid by your organisation" on the right. The names share one column
 *  (app.css, sized to the widest and capped), so every bar starts at the same x; a long name is cut and its tooltip says it whole. */
function rowHTML(r: Card["rows"][number]) {
  const money = (r.tag ? `<em class="cap-tag">${esc(r.tag)}</em>` : "") + (r.money.length ? `<span>${runsHTML(r.money)}</span>` : "");
  return `<div class="cap-row${r.dim ? " dim" : ""}"><div class="cap-r1"><b class="cap-name" title="${esc(nameText(r.name))}">${nameHTML(r.name)}</b>` +
    `<span class="cap-bar"><i style="width:${r.level == null ? 0 : Math.max(2, Math.round(r.level * 100))}%"></i></span><b class="cap-adds">${esc(r.adds)}</b></div>` +
    `<div class="cap-r2"><span class="cap-sub">${r.plan ? `<span class="cap-plan">${esc(r.plan)}</span> · ` : ""}${runsHTML(r.line)}</span>${money ? `<span class="cap-money">${money}</span>` : ""}</div></div>`;
}

/** The whole card. `pop`: the copy in the pop-up (it has a close key and its own label). */
export function fullHTML(c: Card, pop = false) {
  const list = c.rows.length
    ? `<div class="cap-aside"><div class="cap-win cap-list"><div class="cap-lh"><b>Accounts<i class="idot" tabindex="0" role="img" aria-label="${esc(c.caption)}" title="${esc(c.caption)}">i</i></b><span>${esc(c.rowsHint)}</span></div><div class="cap-rows">${c.rows.map(rowHTML).join("")}</div></div></div>`
    : "";
  return `<section class="chart-card capcard cap-full" data-capcard="full" aria-label="Capacity"${pop ? ' role="dialog" aria-modal="true"' : ""}>` +
    `<div class="cc-head"><b>Capacity</b><span>${esc(c.note)}</span>${pop ? '<button type="button" class="cap-x" data-cap-close aria-label="Close">×</button>' : ""}</div>` +
    `<div class="cap-cols"><div class="cap-main">${headline(c, false)}${chartWin(c, "full")}` +
    (c.needs.length ? `<p class="cap-needs">${runsHTML(c.needs)}</p>` : "") +
    c.notes.map((n) => `<p class="cap-note">${runsHTML(n)}</p>`).join("") + `</div>${list}</div></section>`;
}

/** The short form for the first place of the cards' grid: the total with its two lines, a lower timeline, what you use and the one
 *  note about old numbers; a click opens the whole card. */
export function shortHTML(c: Card) {
  return `<div class="chart-card capcard cap-short" data-capcard="short" data-cap-open role="button" tabindex="0" aria-haspopup="dialog" aria-label="Capacity. ${esc(c.spoken)}" title="Opens the whole capacity card">` +
    `<div class="cc-head"><b>Capacity</b><span>${esc(c.note)}</span></div>${headline(c, true)}${chartWin(c, "short")}` +
    (c.needs.length ? `<p class="cap-needs">${runsHTML(c.needs)}</p>` : "") +
    c.notes.filter((n) => n[0]?.k === "caution").map((n) => `<p class="cap-note">${runsHTML(n)}</p>`).join("") + `</div>`;
}

/** The top panel: a compact form for the header's own row: the total, the next reset that brings capacity back, how many accounts
 *  are full, and the line between them. At narrow widths it gives up parts in order (app.css): the line shortens, the two lines
 *  go, then the line, then the label; the total stays. */
export function panelHTML(c: Card) {
  const body = c.total == null
    ? `<span class="cap-pm">Nothing to add up</span>`
    : `<b class="cap-pt">${esc(c.total)}</b>` + (c.chart ? `<span class="cap-spark">${sparkSVG(c.chart)}</span>` : "") +
      `<span class="cap-pn">${c.panel.next ? `<span class="cap-good">${esc(c.panel.next)}</span>` : ""}${c.panel.second ? `<span class="${c.panel.caution ? "cap-warn" : "cap-mu"}">${esc(c.panel.second)}</span>` : ""}</span>`;
  return `<button type="button" class="capcard cap-panel${c.panel.caution ? " old" : ""}" data-capcard="panel" data-cap-open aria-haspopup="dialog" aria-label="${esc(c.panel.spoken)}" title="Opens the whole capacity card"><span class="cap-pl">Capacity</span>${body}</button>`;
}
