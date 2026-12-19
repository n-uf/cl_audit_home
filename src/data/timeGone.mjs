// The time-gone Mark on every limit bar (cl_audit, CHANGELOG Unreleased; Modules/audit_ui/TimeGone.swift TimeGoneMarkRule and
// TimeGoneMark, PaceTick.swift): the white tick across a bar that says how much of the limit's window has passed.
// Drawn on the 5-hour, weekly and model-scoped (Fable) bars in every look that has a bar; not on Rings, the tiny menu bar and
// Dock icons, the Credits row or the Capacity bars.
//
// Plain JS with no Astro imports so that scripts/time-gone.test.mjs can run it.

/** The share of the window gone (0…100) when a limit's bar carries the mark, else null (TimeGoneMarkRule): none for old numbers,
 *  no number, a limit that is 100% used, the window's first percent or a window that is over. One rule for every bar. */
export function markAt(p, elapsed, o = {}) {
  if (o.old || o.none || p == null || elapsed == null) return null;
  return p >= 100 || elapsed < 1 || elapsed >= 100 ? null : elapsed;
}

/** How far the mark stands out over a bar's top and its bottom (TimeGoneMark.height, cl_audit c32a15d5: the bar and 4 pt, or the bar
 *  and 3 pt when the bar is under 4 pt, so the tick doesn't crowd the line under it). */
export const markOverhang = (barH) => (barH < 4 ? 1.5 : 2);

/** The pace tick, "where it ends up at the reset" (PaceTick.height: the bar's own height, 2 pt wide), stands out 0 px: it stays
 *  inside the bar's edges, beside time gone's mark that stands just past them. */
export const PACE_TICK_OVERHANG = 0;
