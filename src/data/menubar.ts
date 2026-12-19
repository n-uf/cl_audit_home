// A profile's menu bar icon (cl_audit 26.11.0), drawn the way the app's MenuBar.swift draws it, for the Settings demo's
// Menu bar card and the site's own menu bar. Styles: Two bars (5-hour over week), Bars + number, Ring (week outside,
// 5-hour inside), Ring + number, Number (the fuller limit), Two numbers. Colours: the level colours, System (the menu
// bar's own colour), Accent (the Mac's accent colour) or the profile's colour. A full limit shows the countdown beside
// the icon ("1h 42m"), or only turns red; in System it's never red (the countdown shows it).
import { accounts, standby, offerOrder, clockAgo, oldSpan, updatedLine, NO_PLAN_WORDS, noPlanMenuLine, noReadingOf, noReadingWords, type AccountId, type CreditsOn } from "./demo";
import { STATUS_WORDS } from "./claudeStatus";
import { creditsBar, creditsColor, CREDITS_WORDS } from "./credits.mjs";
import { backWords, countdownWords, fableShown, fullLimit, weekResetFor, numlineHTML, markAt, markHTML } from "./panelView";
import { WEEK_RESET_WORDS } from "./weekReset.mjs";
import { menuWaitingHTML } from "./waiting";
import { addressRowHTML, escapeHTML, shortText } from "./emails";
import { TERMINAL, SPLIT_WORDS, windowLineHTML } from "./split";
import type { MenuBarLook } from "./prefs";

const level = (p: number) => (p >= 95 ? "#eb445b" : p >= 80 ? "#ef4444" : p >= 50 ? "#f59e0b" : "#22c55e");
const RED = "#eb445b", ACCENT = "#0a84ff";   // a full limit is crimson (26.11.1: from 95 %)

/** After the label while the profile's numbers wait for Terminal's sign-in: "HOME sign in" (MenuBarGlyph.signInWord). */
export const SIGN_IN_WORD = "sign in";   // words: SEO (the app's)
const NO_NUMBERS = "No numbers yet";   // words: SEO (the app's, MenuBarRow)

/** The icon as HTML. `five`/`week` null = no numbers yet; `signIn` = none until Terminal signs in; `dark` = the menu bar it sits in. */
export function glyphHTML(look: MenuBarLook, five: number | null, week: number | null, o: { label?: string; hex?: string; dark: boolean; countdown?: string; old?: string; ended?: boolean; signIn?: boolean }) {
  const fg = o.dark ? "#f2f2f2" : "#1d1d1f";
  const track = o.dark ? "rgba(255,255,255,.28)" : "rgba(0,0,0,.2)";
  const full = (five ?? 0) >= 100 || (week ?? 0) >= 100;
  const sys = look.colours === "system";
  const col = (p: number | null) => {
    if (p == null) return track;
    if (p >= 100 && !sys) return RED;
    return look.colours === "levels" ? level(p) : sys ? fg : look.colours === "accent" ? ACCENT : (o.hex ?? ACCENT);
  };
  const top = Math.max(five ?? 0, week ?? 0);
  const numColor = five == null ? fg : col(top);
  const bar = (p: number | null) => `<u style="background:${track}"><i style="width:${Math.min(100, p ?? 0)}%;background:${col(p)}"></i></u>`;
  const bars = `<span class="mbg-bars">${bar(five)}${bar(week)}</span>`;
  const ring = (() => {
    const r = (rad: number, w: number, p: number | null) => {
      const c = 2 * Math.PI * rad;
      return `<circle cx="8" cy="8" r="${rad}" fill="none" stroke="${track}" stroke-width="${w}"/><circle cx="8" cy="8" r="${rad}" fill="none" stroke="${col(p)}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(c * Math.min(100, p ?? 0)) / 100} ${c}" transform="rotate(-90 8 8)"/>`;
    };
    return `<svg class="mbg-ring" width="16" height="16" viewBox="0 0 16 16">${r(6.5, 2, week)}${r(3.2, 1.8, five)}</svg>`;
  })();
  const pctText = five == null ? "–" : `${Math.round(top)}%`;
  const num = `<span class="mbg-num" style="color:${numColor}">${pctText}</span>`;
  const two = `<span class="mbg-num" style="color:${col(five)}">${five == null ? "–" : Math.round(five)}</span><span class="mbg-dot" style="color:${fg}">·</span><span class="mbg-num" style="color:${col(week)}">${week == null ? "–" : Math.round(week)}</span>`;
  const cd = full && look.whenFull === "countdown" && o.countdown ? `<span class="mbg-cd" style="color:${sys ? fg : RED}">${o.countdown}</span>` : "";
  // full with the countdown: the number styles show only the countdown; the bars and rings keep their drawing
  // a plan that ended (NoPlanWords): "SIDE ended", the word after the label in place of the drawing and the countdown
  // signed out, expired or on another account: "HOME sign in" in amber (the bar's ink in the System colours), never empty bars
  const body = o.ended ? `<span class="mbg-ended" style="color:${fg}">${NO_PLAN_WORDS.ended}</span>`
    : o.signIn ? `<span class="mbg-signin"${sys ? ` style="color:${fg}"` : ""}>${SIGN_IN_WORD}</span>` : o.old ? "" : cd && (look.style === "number" || look.style === "twoNumbers") ? ""
    : cd && (look.style === "barsNumber" || look.style === "ringNumber") ? (look.style === "barsNumber" ? bars : ring)
    : { bars, barsNumber: bars + num, ring, ringNumber: ring + num, number: num, twoNumbers: two }[look.style];
  const label = (look.label || o.ended || o.signIn) && o.label ? `<span class="mbg-lab" style="color:${fg}">${escapeHTML(o.label)}</span>` : "";
  // old numbers (after 26.12.0, OldNumbers): an amber warning triangle and the age after the drawing, in every icon style, and
  // before the countdown while a limit is full; the numbers themselves are drawn dimmed (.old)
  // (MenuBar.swift, `warning()`): the sign and the age stand IN PLACE of the drawing ("WORK ⚠ 48m", no bars, ring or numbers); while a
  // full limit's countdown shows, the sign and then the countdown, with no age. In the System colours the sign is outlined and the
  // age is in the menu bar's ink, not amber.
  const tri = sys
    ? `<svg width="12" height="11" viewBox="0 0 11 10" aria-hidden="true"><path d="M5.5 .9 10.2 9H.8z" fill="none" stroke="${fg}" stroke-width="1" stroke-linejoin="round"/><path d="M5.5 3.7v2.6M5.5 7.4v.1" stroke="${fg}" stroke-width="1.1" stroke-linecap="round"/></svg>`
    : `<svg width="12" height="11" viewBox="0 0 11 10" aria-hidden="true"><path d="M5.5 .6 10.6 9.4H.4z" fill="#ffb24a" stroke="#ffb24a" stroke-width=".8" stroke-linejoin="round"/><path d="M5.5 3.6v2.8M5.5 7.6v.1" stroke="#1c1c1e" stroke-width="1.1" stroke-linecap="round"/></svg>`;
  const old = o.old && !o.ended ? `<span class="mbg-old" title="Numbers are ${o.old} old" style="color:${sys ? fg : "#ffb24a"}">${tri}${cd ? "" : o.old}</span>` : "";
  // Claude's status (after 26.12.0, ClaudeStatus): a small dot at the top right of the icon, on its own ring (html.claude-problem)
  const dot = `<i class="sdot sdot-mb" aria-hidden="true"></i>`;
  return `<span class="mbg${o.old && !o.ended ? " old" : ""}">${label}${body}${old}${o.ended ? "" : cd}${dot}</span>`;
}
/** "48m", "3h", "2d": the age beside the warning triangle in the menu bar. */
export const ageShort = (min: number) => (min < 60 ? `${min}m` : min < 1440 ? `${Math.floor(min / 60)}h` : `${Math.min(99, Math.floor(min / 1440))}d`);

/** A profile's icon with its demo numbers. */
export function profileGlyph(id: AccountId, look: MenuBarLook, label: string, hex: string, dark: boolean) {
  const a = accounts.find((x) => x.id === id)!, f = fullLimit(id);
  // (the countdown of the full limit that holds it back: the 5-hour, or the week in the demo's Week full state)
  const why = noReadingOf(id);   // (no numbers in this demo state: signed out or on another account waits for a sign-in, else none yet)
  if (why) return glyphHTML(look, null, null, { label, hex, dark, signIn: why !== "none" });
  return glyphHTML(look, a.five, a.week, { label, hex, dark, countdown: f ? countdownWords(f.left) : undefined, old: a.oldMin != null ? ageShort(a.oldMin) : undefined, ended: a.endedSince != null });
}

/** The preview lane: from "no numbers yet" to "full", as the app's card shows it. */
export const lane: [string, number | null, number | null, string | undefined][] = [
  ["no numbers yet", null, null, undefined], ["plenty left", 12, 20, undefined], ["half used", 55, 48, undefined],
  ["at limit", 88, 72, undefined], ["full", 100, 64, "1h 42m"],
];

/** "Using usage credits · $148.00 of $164.00 spent": the menu's line while credits are being spent (Credits.line, spentWords). */
const creditsLine = (c: CreditsOn) => {
  const money = (v: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: c.currency ?? "USD" }).format(v);
  return `Using usage credits · ${c.cap != null ? `${money(c.used!)} of ${money(c.cap)} spent` : `${money(c.used!)} spent`}`;   // words: SEO (the app's, Credits.line)
};

/** The Credits row (26.12.0, MenuBarRow): the third row while credits are on, in the limits' own columns: "Credits", the
 *  bar in their bar column (an empty column without a cap), then the value across the percent and reset columns in the
 *  level's colour, the period after it in the reset words' grey ("$6.40 of $10 this month"). The period is dropped when it
 *  doesn't fit (fitMenuCredits, once the menu is on the page); "$6.40 this month", "Cap $10" or "On" stand alone. */
function creditsRowHTML(a: { creditsOn: CreditsOn | null }) {
  const b = creditsBar(a.creditsOn);
  if (!b) return "";
  const c = creditsColor(b, !!a.creditsOn?.old);
  return `<div class="mbm-row mbm-credits" title="${CREDITS_WORDS.help}"><span>${CREDITS_WORDS.title}</span>` +
    `<span class="mbm-bar${b.percent == null ? " none" : ""}">${b.percent == null ? "" : `<i style="width:${b.percent}%;background:${c}"></i>`}</span>` +
    `<span class="mbm-cv"><b style="color:${c}">${b.value}</b>${b.period ? `<span class="mbm-when"> ${b.period}</span>` : ""}</span></div>`;
}
/** Drops the Credits row's period where the value and it don't fit their columns (ViewThatFits in MenuBarRow). */
export function fitMenuCredits(root: ParentNode) {
  root.querySelectorAll<HTMLElement>(".mbm-credits .mbm-cv").forEach((v) => {
    v.classList.remove("short");
    if (v.scrollWidth > v.clientWidth + 1) v.classList.add("short");
  });
}

/** The profile's own menu, opened from its menu bar icon (26.11.88, MenuBar.swift): its row (name, the account in use,
 *  the limits), then the accounts and the actions, as the Dock icon's menu has them. `open`: its Claude window is open;
 *  `win`: the profile has one (Claude window on); `split`: the split by hand (data/split.ts); `cap`: Capacity's two lines, or "". */
export function menuHTML(id: AccountId, name: string, o: { open?: boolean; win?: boolean; split?: boolean; cap?: string } = {}) {
  const a0 = accounts.find((x) => x.id === id)!, ended = a0.endedSince;   // ended: the day its plan ended (NoPlanWords), or null
  // in the split the numbers are Terminal's account's (the sample figures), read through Terminal's sign-in
  const a = o.split ? { ...a0, five: 34, week: 61, fiveLeftMin: 192, weekLeftMin: 3 * 1440, credits: null, creditsOn: null } : a0;
  // a limit's line (MenuBarRow): its name, its bar, its share and when it resets, "in 1h 42m", or "back at 15:28" when full
  // The bar carries the time-gone mark (TimeGoneMark, over a 5 pt bar) on the 5-hour, the week and Fable's alike; `win`: its window in minutes.
  const row = (n: string, p: number, minLeft: number, win: number) =>
    `<div class="mbm-row${a0.oldMin != null ? " old" : ""}"><span>${n}</span><span class="mbm-bw"><span class="mbm-bar"><i style="width:${Math.min(100, p)}%;background:${level(p)}"></i></span>${markHTML(markAt(p, Math.round((1 - minLeft / win) * 100), { old: a0.oldMin != null }), 5)}</span><b style="color:${level(p)}">${p}%</b>` +
    `<span class="mbm-when">${p >= 100 ? backWords(minLeft) : `in ${countdownWords(minLeft)}`}</span></div>`;   // words: SEO (the app's, TimeWords)
  // (DockMenuAccounts, 26.11.89: a row names its account by the address as it is; while addresses are hidden the
  // blurred stand-in, and the address only while the pointer is on the row (.arow))
  const sw = (s: { email: string }) => `<button type="button" class="mbm-it arow" data-mbm="switch" data-to="${s.email}">${addressRowHTML(s.email)}</button>`;
  // the accounts (DockTileMenu.accounts): the account in use ticked, each standby account in the order a full limit offers
  // them (a click opens the Switch page with it picked), Sign in to another account…. In the split, the key: Claude Code's
  // own sign-in in Terminal with the app's account filled in ("Sign Terminal in to …"). Terminal's account in the
  // demo's split is one the profile doesn't list, so it has no row of its own.
  // signed out, expired or on another account (a demo state with no reading): the same key, first in the list; signed out has no
  // account in use to tick (an expired sign-in still names its own)
  const why = o.split ? null : noReadingOf(id), words = why ? noReadingWords(id) : "";
  const signIn = why === "signedOut" || why === "otherAccount", gone = signIn && /signed out/.test(words);
  const accountRows =
    (gone ? "" : `<div class="mbm-it cur arow"><span class="ck">✓</span><span>${addressRowHTML(a.email)}</span></div>`) +
    (ended != null ? `<div class="mbm-sub">${NO_PLAN_WORDS.underRow}</div>` : "") +
    // (26.11.89, MenuRows' MenuAccountRowView: while addresses are hidden the words after the address, its tag, are a step
    // smaller and quieter: .arow-tag; shown, a native item's title, all one size)
    (o.split || signIn ? `<button type="button" class="mbm-it arow lined" data-mbm="signin"><span>${SPLIT_WORDS.terminalKey} to</span><span class="ad">${addressRowHTML(a.email)}</span><span class="arow-tag">…</span></button>` : "") +   // words: SEO (v26.11.88, DockMenuAccounts.swift)
    offerOrder(standby[id]).map(sw).join("") +
    `<button type="button" class="mbm-it" data-mbm="addaccount">Sign in to another account…</button><hr>`;   // words: SEO (v26.11.88)
  // the full limit that holds the profile back (the 5-hour, or the week: the demo's Week full state), as FullLimit.title
  // says it; none in the split (Terminal's sample figures aren't full)
  const f = o.split || why ? null : fullLimit(id);
  const full = f ? `${f.name} full${f.other ? ` · ${f.other} too` : ""} · in ${countdownWords(f.left)}` : "";   // words: SEO (the app's, FullLimit.title)
  // the week at 95% or full, where Claude Code offers week resets (26.12.0, WeekReset.inMenu): "Use a week reset…" right
  // after the profile's row (its week line, Fable's and the credits), before the accounts
  const waiting = menuWaitingHTML(id);
  const reset = !o.split && !why && weekResetFor(id).inMenu
    ? `<button type="button" class="mbm-it" data-mbm="weekreset" title="${WEEK_RESET_WORDS.help}">${WEEK_RESET_WORDS.menu}</button>` : "";
  // the profile's light before its name (26.11.81, ProfileLED), in its colour as set in Settings; a full limit at the
  // right, in crimson, with the time to its reset (no plan here)
  const oldTag = a.oldMin != null ? `<span class="mbm-old">${oldSpan(a.oldMin).toUpperCase()} OLD</span>` : "";   // words: SEO (the app's, MenuBar: the tag beside the name)
  // the header (MenuBarRow.header): the light and name, a full limit's words (crimson), then old numbers' amber tag or, for fresh
  // numbers, when they were read ("Updated 14:02 · 12 min ago"; on a line of its own when it doesn't fit); no status dot: it is on the icon
  // a plan that ended (NoPlanWords): nothing is read, so no "Updated …"; one line in place of the limits, "No plan to read" under the account
  const read = a.oldMin == null && ended == null && !why ? `<span class="mbm-read">${updatedLine(a)}</span>` : "";
  return `<div class="mbm-head"><i class="pled" style="--c:${a.color}" aria-hidden="true"></i><b>Claude ${escapeHTML(name)}</b>${full ? `<span class="hot">${full}</span>` : ""}${oldTag}${read}</div>` +
    // the account in use under the name, with its lamp and its short name (plain text: the menu is built each time it
    // opens, so the short name reads as the setting says then); in the split by hand Terminal's account, " · Terminal",
    // and the amber line, a link to Settings ▸ Accounts, under the numbers (they are that account's)
    (o.split ? `<div class="mbm-acc split"><i></i>${shortText(TERMINAL.email)} · ${SPLIT_WORDS.terminal}</div>`   // words: SEO (v26.11.88)
      : `<div class="mbm-acc${why ? " off" : ""}"><i></i>${shortText(a.email)}</div>`) +
    (ended != null ? `<div class="mbm-sub">${noPlanMenuLine(ended)}</div>` :
      // no numbers: the card's heading says why ("Terminal is signed out"), in amber, else "No numbers yet" (MenuBarRow.signInWords)
      why ? (words ? `<div class="mbm-why">${words}</div>` : `<div class="mbm-sub">${NO_NUMBERS}</div>`) :
      row("5-hour", a.five, a.fiveLeftMin, 300) +
      row("Week", a.week, a.weekLeftMin, 10080) +
      (fableShown(id) ? row("Fable", a.fable!, a.fableLeftMin, 10080) : "") +
      creditsRowHTML(a)) +
    // right under the bars: old numbers' amber line, then Claude's status (after 26.12.0: a lamp, the words, an arrow; html.claude-problem),
    // then, while credits are being spent (a limit is full), the Credits line (Credits.line)
    (a.oldMin != null ? numlineHTML(id).replace('class="numline"', 'class="numline mbm-numline"') : "") +
    `<a class="mbm-status" href="https://status.claude.com" target="_blank" rel="noopener" title="${STATUS_WORDS.help}"><i aria-hidden="true"></i><span>${STATUS_WORDS.problem}<span class="sr-only"> (opens in a new tab)</span></span><span class="arr" aria-hidden="true">↗</span></a>` +
    (!o.split && f && a.creditsOn?.enabled && a.creditsOn.used != null ? `<div class="mbm-sub credit">${creditsLine(a.creditsOn)}</div>` : "") +
    (o.split ? `<div class="mbm-split">${windowLineHTML(id)}</div>` : "") +
    // Capacity (data/capacityBar.ts barLineHTML): "All accounts 188% · 3 of 5 full" and the next reset, there with Always and with Only when
    // little is left (lit or not), gone with Off or when there is nothing to add up
    (o.cap ? `<hr>${o.cap}` : "") +
    reset +
    // Waiting on you (26.12.0, MenuBar.swift WaitingMenu.add, data/waiting.ts): after the row and "Use a week reset…", a
    // separator, then its header and at most 3 rows, then "2 more"
    (waiting ? `<hr>${waiting}` : "") +
    `<hr>` + accountRows +
    // the actions, as the Dock icon's menu has them (DockTileMenu.actions): Claude window ▸ (Open while it's closed;
    // Show and Quit while it's open), Quick chat (cl_quick's: it opens cl_quick, here its site), Refresh now
    (o.win !== false ? `<button type="button" class="mbm-it" data-mbm="winsub" aria-expanded="false">Claude window<span class="chev">›</span></button>` +   // words: SEO (the app's)
      `<div class="mbm-wsub" hidden>${(o.open ? [["win-show", "Show"], ["win-quit", "Quit"]] : [["win-open", "Open"]]).map(([k, t]) => `<button type="button" class="mbm-it" data-mbm="${k}">${t}</button>`).join("")}</div>` : "") +   // words: SEO (the app's)
    `<a class="mbm-it" data-mbm="quickchat" href="https://cl-quick.n-uf.com/" target="_blank" rel="noopener">Quick chat<span class="sr-only"> (opens in a new tab)</span></a>` +   // words: SEO (the app's)
    `<button type="button" class="mbm-it" data-mbm="Refresh now">Refresh now</button><hr>` +
    ["Dashboard", "Profile settings…"].map((t) => `<button type="button" class="mbm-it" data-mbm="${t}">${t}</button>`).join("") +
    `<hr><button type="button" class="mbm-it" data-mbm="hide">Hide from the menu bar</button>`;
}
