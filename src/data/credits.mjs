// The Credits bar (cl_audit, CHANGELOG 26.12.0): while usage credits are on for an account, a third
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

// ── The Credits row (unreleased after 26.12.0; Sources/Credits.swift CreditsRow, CreditsRowView) ─────────────────────
// On the dashboard card and the Dock icon's panel, Credits is a third row drawn in the card's own look (a bar, segments, a
// third ring or a third number), across the whole card, also under a FULL panel. The menu bar menu keeps the Credits bar above.

/** The row's words (CreditsRow, CreditsRowView). */
export const CREDITS_ROW_WORDS = {
  title: "Credits",   // words: SEO (the app's, Credits.swift)
  notInUse: "not in use now", notUsed: "not used this month", inUse: "in use now", usedUp: "used up this month", out: "out of credits",   // words: SEO (the app's, Credits.swift)
  onCredits: "on credits", creditsUsedUp: "credits used up",   // words: SEO (the app's, Credits.swift: the FULL panel's last line)
  about: "Usage credits carry Claude Code on past the plan limits and are paid for. Claude spends them only once a plan limit (the 5-hour, the week or a model's own week) is used up. Anthropic's usage page has the details.",   // words: SEO (the app's, Credits.swift)
};
/** From this share of the cap the amount is red (in use or not); in use, the words too, and the segments past it. */
export const CREDITS_NEAR_FROM = 80;
/** The colours of the row's tones: slate is what was spent while the plan pays (#8a93a6 on the dark faces). */
export const CREDITS_ROW_COLORS = { grey: "#8e8e93", slate: "#8a93a6", amber: "#f59e0b", red: "#eb445b" };

/**
 * What the Credits row shows (Credits.row), or null while credits are off. `limitFull`: a plan limit is full now (the 5-hour,
 * the week or a model's own week): the only time Claude spends credits, so the only time they are "in use".
 *  - state: on (credits on, no amount known), nothingSpent ($0), spent (spent earlier, the plan pays), spending (a limit full,
 *    credits pay), nearCap (spending at 80% of the cap or more), usedUp (the cap reached, or out).
 *  - words: "not in use now", "not used this month", "in use now", "in use · $16 left", "used up this month", "out of credits".
 *  - amount: "$20.60" ("On" with no amount and no cap, else "–"); capWords: "of $164" or null; percent: the share of the cap, or null
 *    (no cap: no bar); tone: the amount's colour by the share of the cap (grey at $0, amber under 80%, red from 80%).
 *  - help: always says the month ("Spent $20.60 of $164 this month").
 * Never a number made up: an amount below zero or not finite counts as absent; amounts are rounded to the currency's minor digits
 * first, so the words, the bar and its colour agree ($9.996 of $10 is used up).
 */
export function creditsRow(c, limitFull = false) {
  if (!c || !(c.enabled || c.out)) return null;
  const m = moneyFormat(c.currency);
  const k = m ? 10 ** m.digits : 1;
  const valid = (v) => (m && typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v * k) / k : null);
  const used = valid(c.used), cap = valid(c.cap);
  const sayv = (v) => (m ? say(v, m) : "");
  const percent = used != null && cap != null && cap > 0 ? Math.min((used / cap) * 100, 100) : null;
  const reached = cap != null ? cap === 0 || (used != null && used >= cap) : false;
  const amount = used != null ? sayv(used) : cap == null && !c.out ? "On" : "–";
  const capWords = cap != null ? `of ${sayv(cap)}` : null;
  const help = used != null && cap != null ? `Spent ${sayv(used)} of ${sayv(cap)} this month`
    : used != null ? `Spent ${sayv(used)} this month`
    : cap != null ? `Up to ${sayv(cap)} this month; what's spent isn't known`
    : c.out ? "Out of credits this month" : "Credits on this month; what's spent isn't known";
  const amountTone = used == null || !(used > 0) ? "grey" : (percent ?? 0) >= CREDITS_NEAR_FROM ? "red" : "amber";
  const make = (state, words, tone) => rowOf({ state, words, amount, capWords, percent, tone: tone ?? amountTone, help });
  if (c.out || reached) {
    const r = make("usedUp", c.out && !reached ? CREDITS_ROW_WORDS.out : CREDITS_ROW_WORDS.usedUp, "red");
    if (cap != null) r.percent = 100;
    return r;
  }
  if (c.enabled && limitFull) {
    if (percent != null && percent >= CREDITS_NEAR_FROM && used != null && cap != null) return make("nearCap", `in use · ${sayv(cap - used)} left`);   // words: SEO (the app's, Credits.swift)
    return make("spending", CREDITS_ROW_WORDS.inUse);
  }
  // the plan pays: the words say so in grey, the bar slate grey
  if (used == null) return make("on", CREDITS_ROW_WORDS.notInUse);
  return used > 0 ? make("spent", CREDITS_ROW_WORDS.notInUse) : make("nothingSpent", CREDITS_ROW_WORDS.notUsed);
}

/** The row with its derived parts (CreditsRow's computed properties). */
function rowOf(r) {
  const spending = r.state === "spending" || r.state === "nearCap";
  const dimmed = !spending && r.state !== "usedUp";
  return {
    ...r, spending, dimmed,
    /** The lamp before "Credits": amber (breathing) while in use, red (steady) once used up; none while the plan pays. */
    lamp: spending ? "amber" : r.state === "usedUp" ? "red" : null,
    /** The words' colour: grey while not in use, amber in use, red from 80% of the cap in use and used up. */
    wordsTone: r.state === "spending" ? "amber" : r.state === "nearCap" || r.state === "usedUp" ? "red" : "grey",
    /** The FULL panel's last line while a limit is full: "on credits" (amber) or "credits used up" (red); null: neither. */
    panelLine: spending ? { text: CREDITS_ROW_WORDS.onCredits, tone: "amber" } : r.state === "usedUp" ? { text: CREDITS_ROW_WORDS.creditsUsedUp, tone: "red" } : null,
    /** The bar's lit colour before the near-cap red: red used up, slate grey not in use, amber in use. */
    barTone: r.state === "usedUp" ? "red" : dimmed ? "slate" : "amber",
  };
}

/** How much of segment `i` of `count` is filled, 0 to 1: the exact share, never rounded up ($20.60 of $164 is 12.6%: 1.5 of 12). */
export const creditsFill = (p, i, count = 12) => Math.min(Math.max((Math.min(Math.max(p ?? 0, 0), 100) / 100) * count - i, 0), 1);
/** Segment `i`'s colour once lit: all red used up; slate grey not in use; in use amber, red past 80% of the cap. */
export const creditsSegmentTone = (row, i, count = 12) => (row.state === "nearCap" && ((i + 1) / count) * 100 > CREDITS_NEAR_FROM ? "red" : row.barTone);
/** The segment that breathes while credits pay: the partly filled one, or, on a segment's end, the next empty one; null: not in
 *  use, no cap, or full. */
export function creditsBreathing(row, count = 12) {
  if (!row.spending || row.percent == null) return null;
  const x = (Math.min(Math.max(row.percent, 0), 100) / 100) * count, kk = Math.round(x);
  if (Math.abs(x - kk) < 1e-6) return kk < count ? { index: kk, tone: creditsSegmentTone(row, kk, count), partial: false } : null;
  const i = Math.floor(x);
  return { index: i, tone: creditsSegmentTone(row, i, count), partial: true };
}
