// The Capacity card as this page has it now, and the one minute every piece of Capacity turns on. Client only; small on purpose: every page with the
// menu bar loads it, while the chart code (data/capacityFit.ts) and the menu's words (data/capacityParts.ts) come when a menu opens.
import { build, loadBillOff, loadCap, loadCapOff, loadTyped, type Card, type CapPrefs } from "./capacity";
import type { AccountId } from "./demo";
import { loadOrder, loadPrefs } from "./prefs";

/** The moment this page was opened: the demo's "resets in 1 d 6 h" is as of then, so a reset is a fixed moment and its countdown runs down while
 *  the page stays open. Set by the first capNow(); one for the whole page (the menu bar, the launcher, the widgets and the card share it). */
let since: Date | null = null;

/** The card as the visitor has it now: their Settings ▸ General ▸ Capacity, the profiles' order and names (what the Dashboard draws it from).
 *  The one place a page builds it, so every piece says the same numbers at the same moment. A stored name that isn't text is ignored. */
export function capNow(now = new Date()): { card: Card | null; cap: CapPrefs } {
  since ??= now;
  const cap = loadCap();
  const names: Partial<Record<AccountId, string>> = {};
  for (const [id, p] of Object.entries(loadPrefs())) if (typeof p?.name === "string") names[id as AccountId] = p.name;
  return { card: build(now, cap.compared, { order: loadOrder(), names, off: loadCapOff(), cancelled: loadBillOff(), typed: loadTyped(), since }), cap };
}

/** One shared minute for the page: every piece that says a countdown or the month (the bar item, the launcher's block, the widgets, the
 *  Settings copies, the Dashboard's card) draws again on `cl:minute`, so they all turn at once. It fires on each full minute, and when a
 *  hidden tab comes back (its timers were paused). */
export const MINUTE = "cl:minute";
function startMinute() {
  const w = window as unknown as { __clMinute?: boolean };
  if (w.__clMinute) return;
  w.__clMinute = true;
  const fire = () => document.dispatchEvent(new Event(MINUTE));
  setTimeout(() => { fire(); setInterval(fire, 60000); }, 60000 - (Date.now() % 60000));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) fire(); });
}
if (typeof window !== "undefined") startMinute();
