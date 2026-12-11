// Two history cards cl_audit added after 26.12.0, drawn from the demo's sample figures (Modules/audit_ui/UsageOverview.swift,
// LimitHistoryCard.swift; Sources/Dashboard.swift): Overview, the first chart, and Limit, the last, which starts off.
//  - Overview: numbers for 7 d, 30 d or All as tiles (Sessions, Replies, Tokens, Active days, Streak, Peak hour, Favourite
//    model), and a map of the last 26 weeks, one cell a day, "replies per day"; days older than the oldest session kept
//    here are a dot ("no session kept": Claude Code's clean-up deletes the terminal's sessions after a while).
//  - Limit: the week's jumps of 5 points or more as cl_audit read them, each with what likely ran on this Mac in that time.
// The demo's figures are made up (the app reads them from the session files and from its own percent log).
import { accounts, allIds, range, formatTokens, modelShares, type AccountId } from "./demo";
import { JUMPS, whenWords, points, summary, driversHTML } from "./jump";

/** The words of both cards (the app's). */
export const HISTORY_WORDS = {
  overview: "Overview",   // words: SEO (the app's, UsageOverview.swift)
  overviewNote: "from the session files on this Mac",   // words: SEO (the app's, UsageOverview.swift)
  numbersFor: "Numbers for",   // words: SEO (the app's, UsageOverview.swift)
  periods: [["7d", "7 d"], ["30d", "30 d"], ["all", "All"]] as const,   // words: SEO (the app's, UsageOverview.swift)
  activity: "Activity · 26 weeks",   // words: SEO (the app's, UsageOverview.swift)
  perDay: "replies per day",   // words: SEO (the app's, UsageOverview.swift)
  noSession: "no session kept", less: "less", more: "more",   // words: SEO (the app's, UsageOverview.swift)
  noSessionHelp: "Claude Code's clean-up deletes the terminal's sessions after 30 days, so the history can't go back further",   // words: SEO (the app's, UsageOverview.swift)
  before: "before the oldest session kept here",   // words: SEO (the app's, UsageOverview.swift)
  limit: "Limit",   // words: SEO (the app's, LimitHistoryCard.swift)
  limitNote: (name: string) => `${name} · the week, from cl_audit's reads`,   // words: SEO (the app's, LimitHistoryCard.swift)
  heads: ["WHEN", "WEEK", "WHAT RAN ON THIS MAC", "TOKENS"],   // words: SEO (the app's, LimitHistoryCard.swift)
  noJump: "No jump of 5 points or more yet. cl_audit keeps the week's percent from the day it began reading it.",   // words: SEO (the app's, LimitHistoryCard.swift)
};
/** The tiles: label, help (the tile's title), as the app has them. */
const TILE_HELP: Record<string, string> = {
  Sessions: "Claude Code sessions with a reply in the period",
  Replies: "Claude's replies in the period (the history counts replies, not your prompts)",
  Tokens: "Input + cache writes + output; cache reads are not counted",
  "Active days": "Days with at least one reply",
  Streak: "Days in a row with a reply, up to today; the longest run in the period",
  "Peak hour": "The hour of the day with the most replies, and the busiest weekday",
  "Favourite model": "The model with the most tokens in the period, and its share of them",
};   // words: SEO (the app's, UsageOverview.swift)

const DAY = 86400000, WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const today = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
/** How far back the demo's kept sessions go (Claude Code's own clean-up keeps 30 days by default): older days in the map are a dot. */
const KEPT_DAYS = 30;

/** The map's days, oldest first: replies per day, a steady made-up pattern (weekdays busier). The tiles' Active days and Streak
 *  are counted from the same days, so the numbers and the map agree. */
const DAYS: { ago: number; n: number }[] = (() => {
  let seed = 20261211; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const out: { ago: number; n: number }[] = [];
  for (let ago = 26 * 7 + 6; ago >= 0; ago--) {
    const wd = new Date(today.getTime() - ago * DAY).getDay(), wk = wd === 0 || wd === 6;
    out.push({ ago, n: ago >= KEPT_DAYS ? 0 : rnd() < (wk ? 0.45 : 0.85) ? Math.round(2 + rnd() * (wk ? 18 : 48)) : 0 });
  }
  return out;
})();

/** The numbers for one period over the shown profiles. */
function stats(per: "7d" | "30d" | "all", ids: AccountId[]) {
  const r = range(per === "7d" ? "7d" : "30d", ids), k = 1;
  const window = per === "7d" ? 7 : KEPT_DAYS;
  const perDay = DAYS.filter((d) => d.ago < window).map((d) => d.n);
  const active = perDay.filter((t) => t > 0).length;
  // the run of days with a reply up to today, and the longest in the period
  let streak = 0; for (let i = perDay.length - 1; i >= 0 && perDay[i] > 0; i--) streak++;
  let best = 0, run = 0; for (const t of perDay) { run = t > 0 ? run + 1 : 0; best = Math.max(best, run); }
  // the busiest hour and weekday, from the heat map's lit cells
  const hours = new Array(24).fill(0), wds = new Array(7).fill(0);
  r.heat.forEach((row, i) => row.cells.forEach((c, h) => { if (c) { hours[h]++; wds[new Date(today.getTime() - (r.heat.length - 1 - i) * DAY).getDay()]++; } }));
  const peakH = hours.indexOf(Math.max(...hours)), peakD = wds.indexOf(Math.max(...wds));
  // the model with the most tokens, and its share
  const m = new Map<string, number>(); let all = 0;
  r.bars.forEach((b) => b.parts.forEach((p) => modelShares(p.id as AccountId).forEach(([name, share]) => { m.set(name, (m.get(name) ?? 0) + p.tokens * share); all += p.tokens * share; })));
  const [fav, favT] = [...m.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["–", 0];
  return {
    sessions: Math.round((r.replies * k) / 9), replies: Math.round(r.replies * k), tokens: Math.round(r.total * k),
    activeDays: active, of: window, streak, best: Math.max(best, streak),
    peak: `${String(peakH).padStart(2, "0")}:00`, peakDay: WD[peakD], fav, favShare: all ? Math.round((favT / all) * 100) : 0,
  };
}

const tile = (label: string, value: string, sub = "") =>
  `<div class="ov-tile" title="${TILE_HELP[label]}"><span class="ov-l">${label}</span><b>${value}</b>${sub ? `<span class="ov-s">${sub}</span>` : ""}</div>`;

/** The Activity map: 26 weeks of columns, a cell a day (replies per day, in one tone), a dot for days before the oldest session kept. */
function mapHTML() {
  const cols: string[] = [];
  const first = new Date(today.getTime() - (26 * 7 - 1 + today.getDay()) * DAY);   // a Sunday: columns are weeks
  for (let w = 0; w < 27; w++) {
    const cells: string[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(first.getTime() + (w * 7 + d) * DAY), ago = Math.round((today.getTime() - date.getTime()) / DAY);
      if (ago < 0) continue;
      const label = `${WD[date.getDay()]} ${date.getDate()} ${MON[date.getMonth()]}`;
      if (ago >= KEPT_DAYS) { cells.push(`<i class="ov-dot" data-tip="${label} · ${HISTORY_WORDS.before}"></i>`); continue; }
      const n = DAYS.find((x) => x.ago === ago)?.n ?? 0;
      cells.push(`<i class="ov-c" style="--a:${n ? (0.18 + 0.82 * Math.min(1, n / 40)).toFixed(2) : 0}" data-tip="${label} · ${n === 1 ? "1 reply" : `${n.toLocaleString("en-US")} replies`}"></i>`);
    }
    cols.push(`<div class="ov-col">${cells.join("")}</div>`);
  }
  // (the map and its legend sit in one recessed panel; pointing at a day says its count in place of "replies per day")
  const levels = [0, 0.18, 0.4, 0.7, 1].map((a) => `<i class="ov-c" style="--a:${a}"></i>`).join("");
  return `<div class="ov-panel"><div class="ov-map" role="img" aria-label="${HISTORY_WORDS.activity}, ${HISTORY_WORDS.perDay}">${cols.join("")}</div>` +
    `<div class="ov-leg"><span class="ov-nk"><i class="ov-dot"></i><span title="${HISTORY_WORDS.noSessionHelp}">${HISTORY_WORDS.noSession}</span></span><span class="grow"></span><span>${HISTORY_WORDS.less}</span>${levels}<span>${HISTORY_WORDS.more}</span></div></div>`;
}

/** The Overview card: its note says who and where from ("since 3 Nov" for All), a Numbers for picker, the tiles, the map. */
export function overviewHTML(ids: AccountId[] = allIds): string {
  // who: "All profiles", a profile's name, or "2 profiles" for a few
  const who = ids.length === accounts.length ? "All profiles" : ids.length === 1 ? accounts.find((a) => a.id === ids[0])!.name : `${ids.length} profiles`;
  const since = new Date(today.getTime() - (KEPT_DAYS - 1) * DAY), sinceWords = `${since.getDate()} ${MON[since.getMonth()]}`;
  const pane = (per: "7d" | "30d" | "all") => {
    if (!ids.length) return `<div class="no-acc">No profile selected</div>`;
    const s = stats(per, ids);
    return `<div class="ov-tiles">${tile("Sessions", s.sessions.toLocaleString("en-US"))}${tile("Replies", s.replies.toLocaleString("en-US"))}${tile("Tokens", formatTokens(s.tokens))}` +
      `${tile("Active days", String(s.activeDays), `· of ${s.of}`)}${tile("Streak", `${s.streak} d`, `· best ${s.best}`)}${tile("Peak hour", s.peak, `· ${s.peakDay}`)}${tile("Favourite model", s.fav, `· ${s.favShare}%`)}</div>`;
  };
  return `<div class="chart-card" data-chart="overview"><div class="cc-head"><b>${HISTORY_WORDS.overview}</b><span data-ov-note>${who} · ${HISTORY_WORDS.overviewNote}<span data-ov-since hidden> · since ${sinceWords}</span></span></div>` +
    `<div class="ov-pick"><span class="ov-l">${HISTORY_WORDS.numbersFor}</span><span class="strip26" role="tablist" aria-label="${HISTORY_WORDS.numbersFor}">${HISTORY_WORDS.periods.map(([k, t]) => `<button type="button" class="key k sm${k === "30d" ? " lt" : ""}" data-ov-per="${k}">${t}</button>`).join("")}</span></div>` +
    HISTORY_WORDS.periods.map(([k]) => `<div class="ov-pane" data-ov-pane="${k}"${k === "30d" ? "" : " hidden"}>${pane(k)}</div>`).join("") +
    `<div class="ov-act"><span class="ov-l">${HISTORY_WORDS.activity}</span> <span class="sub ov-hint" data-ov-hint data-ov-hint0="${HISTORY_WORDS.perDay}">${HISTORY_WORDS.perDay}</span></div>${mapHTML()}</div>`;
}

/** The Limit card (LimitHistoryCard): a key to pick the profile (the percent belongs to its account), the week's jumps newest first
 *  as selectable rows, and beside the chosen one what likely ran (the drivers). Starts off, its key dark. */
export function limitHTML(): string {
  const order = allIds as AccountId[], name = (id: AccountId) => accounts.find((a) => a.id === id)!.name;
  const pane = (id: AccountId, i: number) => {
    const rows = JUMPS[id];
    return `<div class="lm-pane" data-lm-pane="${id}"${i === 0 ? "" : " hidden"}>` +
      (rows.length
        ? `<div class="lm-body"><div class="lm-t"><div class="lm-h">${HISTORY_WORDS.heads.map((h, k) => `<span class="${k === 3 ? "r" : ""}">${h}</span>`).join("")}</div>` +
          rows.map((r, k) => `<button type="button" class="lm-r${k === 0 ? " sel" : ""}" data-lm-row="${id}:${k}" aria-pressed="${k === 0}"><span>${whenWords(r)}</span><b>+${points(r)}</b><span class="lm-w">${summary(r)}</span><span class="r">${r.tokens}</span></button>`).join("") +
          `</div><div class="lm-d">${rows.map((r, k) => `<div class="jump-drv" data-lm-drv="${id}:${k}"${k === 0 ? "" : " hidden"}>${driversHTML(r)}</div>`).join("")}</div></div>`
        : `<p class="sub">${HISTORY_WORDS.noJump}</p>`) + `</div>`;
  };
  return `<div class="chart-card" data-chart="limit" hidden><div class="cc-head"><b>${HISTORY_WORDS.limit}</b><span data-lm-note>${HISTORY_WORDS.limitNote(name(order[0]))}</span></div>` +
    `<div class="strip26 lm-pick" role="tablist" aria-label="Profile">${order.map((id, i) => `<button type="button" class="key k sm${i === 0 ? " lt" : ""}" data-lm-for="${id}" data-lm-name="${name(id)}" style="--lamp:${accounts.find((a) => a.id === id)!.color}">${name(id)}</button>`).join("")}</div>` +
    order.map(pane).join("") + `</div>`;
}
