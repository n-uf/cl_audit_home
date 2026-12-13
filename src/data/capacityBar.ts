// The Capacity item in the menu bar and its line in a profile's own menu (cl_audit after 26.12.0: CapacityBar*.swift, still in review in the
// app). Only what every page with the menu bar needs: the state, the item, the line, the words. The item's menu, with its timeline, is in
// data/capacityParts.ts, which the menu bar loads when the menu opens. Pure: values in, HTML out, the clock passed in, so the checks run
// under node. Each only chooses and words what the card's `facts` hold (data/capacity.ts): nothing is added up here.
import { change, moment, percent, weekOf, ago, type Card, type CapPrefs, type Facts, type MenuBarItem } from "./capacity";
import { esc, nameHTML } from "./capacityView";

/** `quiet`: something is left and not little. `lit`: less than the level in Settings is left. `allFull`: every counted account is full, so no
 *  reset brings anything back. `nothing`: no account can be counted (CapacityBarValue.State). */
export type BarState = "quiet" | "lit" | "allFull" | "nothing";
export function barState(f: Facts, level: number): BarState {
  if (f.counted === 0) return "nothing";
  if (f.full === f.counted) return "allFull";
  // Lit takes both: the number as the bar shows it is under the level (29.6 reads "30%", which is not below 30), and what is left is also
  // under that share of what there'd be with every counted account full. So at 50% of a 60% ceiling it lights from level 84, not before:
  // a level of 90 can't light a bar that is more than 90% full.
  return Math.min(Math.round(f.left), 99999) < level && f.left < (f.ceil * level) / 100 ? "lit" : "quiet";
}
/** Whether the item is drawn: Always, or Only when little is left and it is lit; never with Off. */
export const barShown = (mode: MenuBarItem, state: BarState) => (mode === "always" ? true : mode === "whenLow" ? state === "lit" : false);
/** A profile's own menu carries the capacity line whenever there is a total to say, unless the item is Off: Only when little is left
 *  hides the item while it is quiet, not the line (CapacityBarValue). */
export const barLineShown = (mode: MenuBarItem, state: BarState) => state !== "nothing" && mode !== "off";

const minutesTo = (at: number, now: Date) => Math.max(0, Math.ceil((at - now.getTime()) / 60000));
/** "42 min", "5 h 09 min", "1 d 6 h", "9 days": how long to a moment (CapacityBarWords.countdown). */
export function countdown(at: number, now: Date) {
  const m = minutesTo(at, now);
  if (m < 60) return `${m} min`;
  if (m < 1440) return `${Math.floor(m / 60)} h ${m % 60 < 10 ? "0" : ""}${m % 60} min`;
  if (m < 8 * 1440) return `${Math.floor(m / 1440)} d ${Math.floor((m % 1440) / 60)} h`;
  return `${Math.floor(m / 1440)} days`;
}
function spokenCountdown(at: number, now: Date) {
  const m = minutesTo(at, now), n = (v: number, u: string) => `${v} ${u}${v === 1 ? "" : "s"}`;
  if (m < 60) return n(m, "minute");
  if (m < 1440) return n(Math.floor(m / 60), "hour") + (m % 60 === 0 ? "" : " " + n(m % 60, "minute"));
  if (m < 8 * 1440) return n(Math.floor(m / 1440), "day") + (Math.floor((m % 1440) / 60) === 0 ? "" : " " + n(Math.floor((m % 1440) / 60), "hour"));
  return n(Math.floor(m / 1440), "day");
}
/** The resets still to come at `now`: a reset that has passed is not counted down to. */
export const upcoming = (f: Facts, now: Date) => f.resets.filter((e) => e.at > now.getTime());
export const BAR_MESSAGE = "Nothing to add up";
export const barFull = (f: Facts, st: BarState) => (f.counted > 1 ? (st === "allFull" ? `all ${f.counted} full` : `${f.full} of ${f.counted} full`) : f.full === 1 ? "full" : "1 account");
export const barHeadline = (c: Card, st: BarState) => (st === "nothing" ? BAR_MESSAGE : st === "allFull" ? `${c.total} · ${barFull(c.facts, st)}` : `${c.total} left · ${barFull(c.facts, st)}`);

/** What VoiceOver and the tooltip say of the item and its menu: one plain sentence, never a name. */
export function barSpoken(c: Card, cap: CapPrefs, now: Date): string {
  const f = c.facts, st = barState(f, cap.below);
  if (st === "nothing") return "Capacity: " + BAR_MESSAGE.toLowerCase() + ".";
  let s = `Capacity: ${c.total} of ${weekOf(f.unit)}`;
  s += st === "allFull" ? `, ${barFull(f, st)}` : ` left, ${barFull(f, st)}`;
  if (st === "lit") s += `, less than ${cap.below}% left`;
  if (f.stale && f.oldest != null) s += `, oldest reading ${ago(f.oldest)}`;
  if (f.missing > 0) s += `, ${f.missing} not counted`;
  s += ".";
  const r = upcoming(f, now)[0];
  if (st === "allFull") s += " Every account is full: no reset brings anything back.";
  else if (r) s += st === "lit" ? ` Next reset in ${spokenCountdown(r.at, now)} brings back ${percent(r.change)}.` : ` Next reset ${moment(new Date(r.at))} brings back ${percent(r.change)}.`;
  return s;
}

/** The item as it sits in the menu bar: a gauge (what is left of everything there'd be with every counted account full, a tick at one full
 *  week of the compared plan), the total, then the next reset that brings something back and how much ("188% · Sat 09:00 +95%"), or, below
 *  the level, the countdown on a lit plate ("7% · in 1 d 6 h +95%"). Lit is told by the outline and the words, not by colour alone; old numbers
 *  by a "~" before the total. "": the item is not drawn (Off, or Only when little is left and it is not). */
export function barItemHTML(c: Card, cap: CapPrefs, now: Date, o: { as?: "bar" | "preview" } = {}) {
  const f = c.facts, st = barState(f, cap.below);
  if (!barShown(cap.menuBar, st)) return "";
  const r = st === "quiet" || st === "lit" ? upcoming(f, now)[0] : null;
  const fill = f.ceil > 0 ? Math.min(Math.max(f.left / f.ceil, 0), 1) : 0, tick = f.ceil > 100 ? 100 / f.ceil : null;
  const tail = r ? `<span class="ci-sep" aria-hidden="true">·</span><span class="ci-tail">${esc(st === "lit" ? "in " + countdown(r.at, now) : moment(new Date(r.at)))}</span><span class="ci-amt">${esc(change(r.change))}</span>` : "";
  const spoken = barSpoken(c, cap, now);
  return `<button type="button" class="capitem${st === "lit" ? " lit" : ""}${f.stale ? " old" : ""}${st === "nothing" ? " none" : ""}" data-mb-cap="${o.as ?? "bar"}" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(spoken)}" title="${esc(spoken)}">` +
    `<span class="ci-gauge" aria-hidden="true"><i style="width:${Math.round(fill * 100)}%"></i>${tick != null ? `<b style="left:${(tick * 100).toFixed(1)}%"></b>` : ""}</span>` +
    `<span class="ci-total">${f.stale && st !== "nothing" ? "~" : ""}${st === "nothing" ? "–" : esc(c.total ?? "–")}</span>${tail}</button>`;
}

/** The two lines under a profile's limits in its own menu: "All accounts 188% · 3 of 5 full" and "Next reset Sat 09:00 · Work +95%". It is
 *  there with Always and with Only when little is left (lit or not), and gone with Off or when there is nothing to add up. */
export function barLineHTML(c: Card, cap: CapPrefs, now: Date) {
  const f = c.facts, st = barState(f, cap.below);
  if (!barLineShown(cap.menuBar, st) || c.total == null) return "";
  const r = st === "quiet" || st === "lit" ? upcoming(f, now)[0] : null;
  const when = r ? (st === "lit" ? "in " + countdown(r.at, now) : moment(new Date(r.at))) : "";
  return `<div class="mbm-capline"><div class="cl-1"><span>All accounts</span><b>${esc(c.total)}</b><span class="cl-f">${esc(barFull(f, st))}</span></div>` +
    (r ? `<div class="cl-2">Next reset ${esc(when)} · <span class="cl-n">${nameHTML(r.name)}</span> ${esc(change(r.change))}</div>` : "") + `</div>`;
}
