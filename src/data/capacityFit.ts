// Draws the timelines of the launcher's block, the widget and the menu bar menu again at the width they have (the app's chart is a Canvas at its
// own width: its text is 10 px, never scaled), with the words measured by the browser. Client only: the server draws each at a guessed width
// (data/capacityParts.ts), so the page has a picture before this runs.
import { build, loadCap, type Card, type CapPrefs } from "./capacity";
import type { AccountId } from "./demo";
import { chartSVG, type Measure } from "./capacityView";
import { FIT_H, chartFor, type FitKind } from "./capacityParts";
import { loadOrder, loadPrefs } from "./prefs";

/** The card as the visitor has it now: their Settings ▸ General ▸ Capacity, the profiles' order and names (what the Dashboard draws it from). */
export function capNow(now = new Date()): { card: Card | null; cap: CapPrefs } {
  const cap = loadCap();
  const names = Object.fromEntries(Object.entries(loadPrefs()).map(([id, p]) => [id, p.name])) as Partial<Record<AccountId, string>>;
  return { card: build(now, cap.compared, { order: loadOrder(), names }), cap };
}

let measure: Measure | null = null;
const textWidth = (): Measure => {
  if (measure) return measure;
  const cx = document.createElement("canvas").getContext("2d")!, fam = getComputedStyle(document.body).fontFamily;
  return (measure = (s, bold) => { cx.font = `${bold ? 600 : 400} 10px ${fam}`; return cx.measureText(s).width; });
};

/** Every `[data-cap-fit]` under `root` is drawn at its own width. */
export function fitCapCharts(root: ParentNode, card: Card | null) {
  if (!card) return;
  root.querySelectorAll<HTMLElement>("[data-cap-fit]").forEach((el) => {
    const w = Math.floor(el.clientWidth), kind = el.dataset.capFit as FitKind, chart = chartFor(card, kind);
    if (!chart || w < 120 || el.dataset.w === String(w)) return;
    el.dataset.w = String(w);
    el.innerHTML = chartSVG(chart, w, FIT_H[kind], textWidth());
  });
}
