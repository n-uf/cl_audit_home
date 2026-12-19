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

/** How far the mark stands out over a bar's top and its bottom (TimeGoneMark.height: the bar and 8 pt, or 1.5 times its height
 *  when the bar is thinner than 5.3 pt, so the tick doesn't crowd the line under it). */
export const markOverhang = (barH) => Math.min(4, barH * 0.75);

/** The pace tick, "where it ends up at the reset" (PaceTick.height: the bar's height and 2 pt), stands out 1 px at each end:
 *  the short tick beside time gone's tall one. */
export const PACE_TICK_OVERHANG = 1;
