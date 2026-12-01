// The Credits bar (cl_audit, CHANGELOG "Unreleased", for 26.11.90): while usage credits are on for an account, a third
// bar under the 5-hour and the week on the card and in the Dock panel, and a third row in the menu bar menu. The rule
// and the words are the app's Credits.bar and CreditsBar (Sources/Credits.swift), so the demo draws every case the app
// does; the demo's own figures are in data/demo.ts (`creditsOn`).
//
// Plain JS with no Astro imports so that scripts/credits.test.mjs can run it.

/** The bar's title, its period and its help (CreditsBar.title, CreditsBar.period, CreditsBarView's help). */
export const CREDITS_WORDS = {
  title: "Credits",   // words: SEO (the app's, Credits.swift)
  period: "this month",   // words: SEO (the app's, Credits.swift)
  on: "On",   // words: SEO (the app's, Credits.swift)
  out: "Out of credits",   // words: SEO (the app's, Credits.swift)
  help: "Usage credits carry Claude Code on past the plan limits and are paid for. Anthropic's usage page has the details.",   // words: SEO (the app's, Credits.swift)
};

/** The bar's fill and its value's colour by level (Painter.green, .amber, .crimson); old figures grey (Painter.grey). */
export const CREDITS_COLORS = { green: "#22c55e", amber: "#f59e0b", crimson: "#eb445b", grey: "#6b7280" };

/** A currency's two ways of saying an amount (en_US words, the currency's own sign and minor digits; and whole, with
 *  none), or null without a three-letter code: no amount is said in an unknown currency (CreditsBar.formatter). */
export function moneyFormat(code) {
  if (typeof code !== "string" || !/^[A-Za-z]{3}$/.test(code)) return null;
  try {
    const cur = code.toUpperCase();
    const full = new Intl.NumberFormat("en-US", { style: "currency", currency: cur });
    const whole = new Intl.NumberFormat("en-US", { style: "currency", currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 });
    return { full, whole, digits: full.resolvedOptions().maximumFractionDigits };
  } catch {
    return null;
  }
}

/** An amount already rounded to the currency's minor digits: whole without them ("$10", "¥1,000"), else with them
 *  ("$6.40") (CreditsBar.say). */
const say = (v, m) => (v === Math.round(v) ? m.whole : m.full).format(v);

/**
 * What the Credits bar shows (Credits.bar), or null while credits are off.
 * `c`: { enabled, out, used, cap, currency } as the usage reply has them (used and cap in the currency's units).
 * Returns { value, percent, level, period }: percent null = no bar; period null = said on the value's own line.
 *  - With a cap and the amount spent: "$6.40 of $10", the bar filled to the share spent, green, amber from 80% of the cap,
 *    crimson once it is reached (or passed) or the credits ran out; "this month" under it.
 *  - A cap without the amount spent (or a cap of nothing): "Cap $10", no bar (crimson for a cap of nothing).
 *  - No cap: "$6.40 this month", no bar.
 *  - No amount, or no known currency: "On" ("Out of credits" once they ran out).
 * Never a number made up: an amount below zero or not finite counts as absent. Amounts are rounded to the currency's
 * minor digits first, so the words, the bar and its colour agree ($9.996 is "$10 of $10", full).
 */
export function creditsBar(c) {
  if (!c || !(c.enabled || c.out)) return null;
  const level = c.out ? "crimson" : "green";
  const bare = { value: c.out ? CREDITS_WORDS.out : CREDITS_WORDS.on, percent: null, level, period: null };
  const m = moneyFormat(c.currency);
  if (!m) return bare;
  const k = 10 ** m.digits;
  const valid = (v) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v * k) / k : null);
  const used = valid(c.used), cap = valid(c.cap);
  if (used != null && cap != null && cap > 0) {
    const p = (used / cap) * 100;
    const lv = c.out || p >= 100 ? "crimson" : p >= 80 ? "amber" : "green";
    return { value: `${say(used, m)} of ${say(cap, m)}`, percent: Math.min(p, 100), level: lv, period: CREDITS_WORDS.period };
  }
  if (cap != null) return { value: `Cap ${say(cap, m)}`, percent: null, level: cap === 0 ? "crimson" : level, period: null };   // words: SEO (the app's, Credits.swift)
  if (used != null) return { value: `${say(used, m)} ${CREDITS_WORDS.period}`, percent: null, level, period: null };
  return bare;
}

/** The bar's (and its value's) colour: the level's, grey for old figures (CreditsBar.color(stale:)). */
export const creditsColor = (bar, old = false) => (old ? CREDITS_COLORS.grey : CREDITS_COLORS[bar.level]);
