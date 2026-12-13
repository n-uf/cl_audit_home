// Waiting on you, as cl_audit 26.12.0 has it (tag v26.12.0: Sources/WaitingOnYou.swift, WaitingViews.swift, MenuBar.swift,
// Launcher.swift, Settings.swift; CHANGELOG 26.12.0). It follows the released code, no longer the design sketch.
//
// A profile's Claude Code sessions that need your OK or an answer, or have ended a turn (Finished, Paused, Stopped). Off
// until turned on in Settings ▸ the profile (per profile). Where it shows:
//  - the dashboard card: one line under the bars, "› WAITING ON YOU" and the count of sessions that need you, opened by a
//    click (remembered per profile); open, at most 3 rows with the up and down keys, "1–3 of 5" and a fade at an edge;
//  - the menu bar: a small amber count after the profile's icon, and the rows in its menu under the Week line (after "Use
//    a week reset…"), 3, then "2 more";
//  - a notification when a session starts waiting (Notifications: Off, Needs you, + Finished);
//  - Settings ▸ the profile: WAITING ON YOU, open, right after Claude window (after 26.12.0; before, folded after Sessions);
//    its switch asks first, both ways (Allow with a collapsed Details, a diff of what changes, or Turn off; Close where Claude
//    Code switches such helpers off).
// Every piece of the demo is here, behind WAITING_ON_YOU: the card's slot (AccountCard.astro), the menu bar's count and
// rows (layouts/Desktop.astro, data/menubar.ts), the Settings card and its sheet (SettingsPage.astro, pages/settings.astro)
// and the styles (app.css, "Waiting on you") only call into this module. A row's click does nothing (WaitingViews.swift:3).
// The demo starts as a person would have it: "work" turned on, "home" off as every profile starts (turn it on in Settings
// to see the approval and a notification), "side" with Claude Code's helpers switched off. Sample folders and paths only.
import type { AccountId } from "./demo";
import { accounts } from "./demo";
import { loadPrefs } from "./prefs";
import { escapeHTML } from "./emails";

/** The one switch for the whole demo of Waiting on you: false hides every piece of it. */
export const WAITING_ON_YOU = true;

type Reason = "needsPermission" | "question" | "finished" | "paused" | "failed";
type Notify = "off" | "needsYou" | "finished";
type Filter = "all" | "needs" | "finished";

/** The app's words (v26.12.0). */
export const WAITING_WORDS = {
  title: "Waiting on you",   // words: SEO (the app's, WaitingViews.swift)
  // a row's reason (WaitingLine.words) and the notification's (WaitingLine.alertWords, after "Claude <name>: ")
  reason: { needsPermission: "Needs permission", question: "Question", finished: "Finished", paused: "Paused", failed: "Stopped" } as Record<Reason, string>,   // words: SEO (the app's, WaitingOnYou.swift)
  alert: { needsPermission: "needs permission", question: "has a question", finished: "finished", paused: "paused", failed: "stopped" } as Record<Reason, string>,   // words: SEO (the app's, WaitingOnYou.swift)
  more: (n: number) => `${n} more`,   // words: SEO (the app's, WaitingViews.swift)
  of: (a: number, b: number, n: number) => `${a}–${b} of ${n}`,   // words: SEO (the app's, WaitingViews.swift)
  show: "Show the sessions waiting on you", hide: "Hide the sessions",   // words: SEO (the app's, WaitingViews.swift)
  up: "Show the one above", down: "Show the one below",   // words: SEO (the app's, WaitingViews.swift)
  // Settings ▸ the profile ▸ WAITING ON YOU (WaitingCard). After 26.12.0 it is open, no fold, right after Claude window, with or
  // without a window; each row has its ⓘ
  cardInfo: "This profile's Claude Code sessions that wait for you, listed under its usage on the card and in the menu bar menu, with a Mac notification if you want one. Turning it on adds a small helper to this profile's Claude Code settings; turning it off takes it out.",   // words: SEO (the app's, WaitingViews.swift)
  switchLabel: "Waiting on you",   // words: SEO (the app's, WaitingViews.swift)
  switchInfo: "Lists this profile's Claude Code sessions that need your OK or an answer, under its usage on the card and in the menu bar menu.",   // words: SEO (the app's, WaitingViews.swift; its ⓘ goes on with `cover`)
  switchOn: "on", switchOff: "off",   // words: SEO (the app's, WaitingViews.swift)
  notifications: "Notify when",   // words: SEO (the app's, WaitingViews.swift)
  notifyTitle: { off: "Off", needsYou: "Needs you", finished: "Finished too" } as Record<Notify, string>,   // words: SEO (the app's, WaitingOnYou.swift)
  notifyInfo: "A Mac notification when a session in this profile needs your OK or an answer. Finished too: also when one finishes its turn, pauses or stops. Off: listed only, no notification.",   // words: SEO (the app's, WaitingViews.swift)
  sound: "Sound", soundOn: "with the alert sound", soundOff: "silent",   // words: SEO (the app's, WaitingViews.swift)
  soundInfo: "Plays the alert sound with the Mac notification.",   // words: SEO (the app's, WaitingViews.swift)
  cover: "Sessions on this Mac that have waited 6 s or more. Cloud and SSH sessions aren't shown.",   // words: SEO (the app's, WaitingViews.swift)
  blockedState: "off in Claude Code",   // words: SEO (the app's, WaitingViews.swift)
  // the open list's filter while Notify when is Finished too (WaitingFilter): All, Needs you, Finished, each with its count
  filter: { all: "All", needs: "Needs you", finished: "Finished" } as Record<Filter, string>,   // words: SEO (the app's, WaitingViews.swift)
  // the sheets (WaitingApproval)
  onTitle: (name: string) => `Turn on Waiting on you for Claude ${name}?`,   // words: SEO (the app's, WaitingViews.swift)
  onText: "cl_audit adds a small helper to Claude Code for this profile so it can tell when a session waits for you. Your own settings stay as they are; turning this off removes it.",   // words: SEO (the app's, WaitingViews.swift)
  offTitle: (name: string) => `Turn off Waiting on you for Claude ${name}?`,   // words: SEO (the app's, WaitingViews.swift)
  offText: "cl_audit takes its helper out of Claude Code for this profile. Your own settings stay as they are.",   // words: SEO (the app's, WaitingViews.swift)
  blockedTitle: "Claude Code has helpers switched off here",   // words: SEO (the app's, WaitingViews.swift)
  blocked: "Claude Code's settings for this profile switch off helpers like this one, so cl_audit can't see when a session waits.",   // words: SEO (the app's, WaitingOnYou.swift Problem.blocked)
  blockedKeep: "cl_audit leaves that setting as it is.",   // words: SEO (the app's, WaitingViews.swift)
  details: "Details",   // words: SEO (the app's, WaitingViews.swift)
  cancel: "Cancel", allow: "Allow", turnOff: "Turn off", close: "Close",   // words: SEO (the app's, WaitingViews.swift)
};

/** How long a row has waited, as WaitingLine.age says it: "now", "4 min", "1 h 5 min". */
export const ageWords = (m: number) => (m < 1 ? "now" : m < 60 ? `${m} min` : m % 60 === 0 ? `${m / 60} h` : `${Math.floor(m / 60)} h ${m % 60} min`);

/** Exactly what turning it on adds to the profile's Claude Code settings, for Details (read only): cl_kit 26.11.12's
 *  Waiting.details (WaitingHooks.swift), its six entries, with cl_audit's own folder for the helper and the profile's log
 *  (WaitingOnYou.swift: Application Support/usage-n-uf/waiting) and the app's bundle. Sample paths. */
export function detailsText(id: AccountId) {
  const dir = "/Users/you/Library/Application Support/usage-n-uf/waiting", helper = `${dir}/helper.zsh`, log = `${dir}/${id}.log`, app = "/Applications/cl_audit.app";
  const command = (event: string) => `[ -x '${helper}' ] && '${helper}' '${log}' ${event} '${app}'; exit 0`;
  const asks = ["permission_prompt", "worker_permission_prompt", "elicitation_dialog", "elicitation_url_dialog", "agent_needs_input"].join("|");
  const group = (event: string, o: { async?: boolean; timeout?: number; matcher?: string }) => [{
    ...(o.matcher ? { matcher: o.matcher } : {}),
    hooks: [{ type: "command", command: command(event), ...(o.async ? { async: true } : {}), ...(o.timeout ? { timeout: o.timeout } : {}) }],
  }];
  return JSON.stringify({ hooks: {
    Notification: group("Notification", { async: true, matcher: asks }),
    UserPromptSubmit: group("UserPromptSubmit", { async: true }),
    PostToolBatch: group("PostToolBatch", { async: true }),
    Stop: group("Stop", { timeout: 1 }),
    StopFailure: group("StopFailure", { timeout: 1 }),
    SessionEnd: group("SessionEnd", { timeout: 1 }),
  } }, null, 2);
}

/** Details in the approval sheet, after 26.12.0 (WaitingViews.swift): a diff of what turning it on changes, not the whole file:
 *  the profile's settings path, then a hunk with cl_audit's own pieces as green `+` lines (a red `-` line for anything it
 *  replaces); "(a new file)" where there is none yet. Sample path and figures. `kind`: how a line is drawn. */
export function detailsDiff(id: AccountId): { kind: "path" | "hunk" | "add" | "del" | "note"; text: string }[] {
  // (SettingsDiff: the file's path with home as "~", then one "@@ hooks @@" line before each piece cl_audit adds, its lines "+…" with the
  // indent they share taken off; the tint is the line's background)
  const dir = accounts.find((a) => a.id === id)!.dir;
  const hooks = JSON.parse(detailsText(id)).hooks as Record<string, unknown>;
  return [
    { kind: "path", text: `${dir}/settings.json` },
    ...Object.entries(hooks).flatMap(([event, group]) => [
      { kind: "hunk" as const, text: "@@ hooks @@" },   // words: SEO (the app's, SettingsDiff)
      ...JSON.stringify({ [event]: group }, null, 2).split("\n").slice(1, -1).map((l) => ({ kind: "add" as const, text: `+${l.slice(2)}` })),
    ]),
  ];
}

/** A row: the folder's last name, why it waits, for how many minutes. */
type Row = { folder: string; reason: Reason; min: number };
const needsYou = (r: Row) => r.reason === "needsPermission" || r.reason === "question";
/** The order the rows show in (WaitingWatch.order): the ones that need you first, the longest waiting first, then the
 *  turns that ended, the newest first. */
const order = (rows: Row[]) => [...rows.filter(needsYou).sort((a, b) => b.min - a.min), ...rows.filter((r) => !needsYou(r)).sort((a, b) => a.min - b.min)];
/** Sample sessions (folder names from the design sketch): "home" 2 that need you and 1 finished, "work" 5, "side" none. */
const ROWS: Record<AccountId, Row[]> = {
  home: [{ folder: "my-app", reason: "needsPermission", min: 2 }, { folder: "docs-site", reason: "question", min: 0 }, { folder: "api-server", reason: "finished", min: 4 }],
  work: [
    { folder: "my-app", reason: "needsPermission", min: 12 }, { folder: "billing", reason: "needsPermission", min: 5 },
    { folder: "docs-site", reason: "question", min: 1 }, { folder: "infra", reason: "needsPermission", min: 0 }, { folder: "scripts", reason: "question", min: 0 },
  ],
  side: [],
};
const WINDOW = 3;   // the card's and the menu's rows: never more than 3 (WaitingCardList.window)

/** A profile's choice (WaitingChoice; off: none) and the demo's Claude Code settings: `blocked`, they switch such helpers
 *  off (the demo's "side": Settings says so, and it can't be turned on). */
type WaitSet = { on: boolean; notify: Notify; sound: boolean; blocked: boolean };
const DEFAULTS: Record<AccountId, WaitSet> = {
  home: { on: false, notify: "needsYou", sound: true, blocked: false },   // off, as every profile starts
  work: { on: true, notify: "needsYou", sound: true, blocked: false },    // turned on, with the defaults
  side: { on: false, notify: "needsYou", sound: true, blocked: true },
};
type State = { set: Record<AccountId, WaitSet>; cardOpen: Partial<Record<AccountId, boolean>>; top: Partial<Record<AccountId, number>>; filter: Partial<Record<AccountId, Filter>> };
const w = (typeof window !== "undefined" ? window : {}) as any;
// kept on window like the cards' switches: it survives page changes, not a reload
const state = (): State => (w.__clWaiting ??= { set: JSON.parse(JSON.stringify(DEFAULTS)), cardOpen: {}, top: {}, filter: {} });

const rowsOf = (id: AccountId) => (WAITING_ON_YOU && state().set[id].on ? order(ROWS[id]) : []);
/** How many sessions need you (a turn that ended doesn't count). */
const needs = (id: AccountId) => rowsOf(id).filter(needsYou).length;
/** The profile's name as set in Settings. */
const nameOf = (id: AccountId) => loadPrefs()[id].name.trim() || accounts.find((a) => a.id === id)!.name;
/** A count as a badge's words: "9+" beyond nine (WaitingOnYou.badge). */
const badge = (n: number) => (n > 9 ? "9+" : `${n}`);

// a row (WaitingRowView, WaitingMenuRow): the folder, its reason (amber while it needs you), how long it has waited
const rowHTML = (r: Row) => `<div class="wy-r${needsYou(r) ? "" : " done"}"><b class="wy-f">${r.folder}</b><span class="wy-w">${WAITING_WORDS.reason[r.reason]}</span>` +
  `<span class="wy-a">${ageWords(r.min)}</span></div>`;
const countHTML = (n: number) => (n ? `<span class="wy-n">${badge(n)}</span>` : "");
const navIcon = (up: boolean) => `<svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="${up ? "M2 6.5 5 3.5l3 3" : "M2 3.5 5 6.5l3-3"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** The card's part, under the bars (WaitingCardList, Launcher.swift): collapsed, one line, the title and the count (none
 *  while only ended turns wait), no hairline; open, a window of at most 3 rows, with more the up and down keys, "1–3 of 5"
 *  and a fade at the edge with more that way. Off, or nothing waiting: no line at all. */
export function cardWaitingHTML(id: AccountId) {
  const all = rowsOf(id);
  if (!all.length) return "";
  const s = state(), n = needs(id), open = !!s.cardOpen[id];
  // the whole line is the key (after 26.12.0): a click anywhere on it, but the up and down keys, opens or closes the list
  const head = `<button type="button" class="wy-hb" data-wy-toggle="${id}" aria-expanded="${open}" title="${open ? WAITING_WORDS.hide : WAITING_WORDS.show}"><i class="wy-chev${open ? " open" : ""}" aria-hidden="true">›</i><span class="wy-t">${WAITING_WORDS.title}</span>${countHTML(n)}</button>`;
  if (!open) return `<div class="wy wy-c"><div class="wy-h">${head}</div></div>`;
  // with Notify when ▸ Finished too, a filter line: All, Needs you, Finished, each with its count (remembered per profile, starts
  // at All; none for Needs you, which lists only what needs you)
  const withFilter = s.set[id].notify === "finished";
  const f: Filter = withFilter ? s.filter[id] ?? "all" : "all";
  const rows = f === "needs" ? all.filter(needsYou) : f === "finished" ? all.filter((r) => !needsYou(r)) : all;
  const count = (k: Filter) => (k === "all" ? all.length : k === "needs" ? all.filter(needsYou).length : all.filter((r) => !needsYou(r)).length);
  const filterLine = withFilter
    ? `<div class="wy-flt" role="group" aria-label="${WAITING_WORDS.title}">${(["all", "needs", "finished"] as Filter[]).map((k) => `<button type="button" data-wy-filter="${id}" data-f="${k}" class="${f === k ? "on" : ""}" aria-pressed="${f === k}">${WAITING_WORDS.filter[k]} ${count(k)}</button>`).join("")}</div>` : "";
  const last = Math.max(0, rows.length - WINDOW), top = Math.min(Math.max(0, s.top[id] ?? 0), last);
  const many = rows.length > WINDOW;
  const pos = many
    ? `<span class="wy-sp"></span><span class="wy-pos">${WAITING_WORDS.of(top + 1, top + WINDOW, rows.length)}</span>` +
      `<button type="button" class="wy-nav" data-wy-nav="${id}" data-dir="-1" aria-label="${WAITING_WORDS.up}" title="${WAITING_WORDS.up}"${top === 0 ? " disabled" : ""}>${navIcon(true)}</button>` +
      `<button type="button" class="wy-nav" data-wy-nav="${id}" data-dir="1" aria-label="${WAITING_WORDS.down}" title="${WAITING_WORDS.down}"${top === last ? " disabled" : ""}>${navIcon(false)}</button>`
    : "";
  const fade = many ? `${top > 0 ? " above" : ""}${top < last ? " below" : ""}` : "";
  return `<div class="wy"><div class="wy-h">${head}${pos}</div>${filterLine}` +
    `<div class="wy-win${fade}" data-wy-win="${id}">${rows.slice(top, top + WINDOW).map(rowHTML).join("")}</div></div>`;
}

/** The menu bar menu's part (WaitingMenu, MenuBar.swift): under the profile's row and "Use a week reset…", after a
 *  separator, "WAITING ON YOU" and the count, at most 3 rows, then "2 more" with the rest (the app's submenu; here it opens
 *  under it, as the menu's Claude window does). */
export function menuWaitingHTML(id: AccountId) {
  const rows = rowsOf(id);
  if (!rows.length) return "";
  const rest = rows.slice(WINDOW);
  return `<div class="wy wy-menu"><div class="wy-h"><span class="wy-t">${WAITING_WORDS.title}</span>${countHTML(needs(id))}</div>` +
    rows.slice(0, WINDOW).map(rowHTML).join("") +
    (rest.length ? `<button type="button" class="mbm-it wy-more" data-mbm="wymore" aria-expanded="false">${WAITING_WORDS.more(rest.length)}<span class="chev">›</span></button>` +
      `<div class="wy-subm" hidden>${rest.map(rowHTML).join("")}</div>` : "") + `</div>`;
}

/** The small amber count after a profile's menu bar icon while something needs you ("9+" beyond nine). */
export function menuCountHTML(id: AccountId) {
  const n = needs(id);
  return n ? `<span class="mb-c" aria-hidden="true">${badge(n)}</span>` : "";
}
/** The count for the icon's label (", 2 waiting"), or nothing while none need you. */
export function menuCountWords(id: AccountId) {
  const n = needs(id);
  return n ? `, ${n} waiting` : "";
}

/** The Settings card for the profile shown (SettingsPage.astro's [data-wy-settings], WaitingCard): open, right after Claude
 *  window, with or without a window (after 26.12.0). Its ⓘ, then the switch (on / off, its ⓘ ends with what isn't covered), the
 *  blocked sentence in amber where Claude Code switches helpers off, and, while it's on, Notify when and, while it notifies,
 *  Sound, each with its ⓘ. */
export function paintWaitingSettings(id: AccountId) {
  const card = document.querySelector<HTMLElement>("[data-wy-settings]");
  if (!card) return;
  card.hidden = !WAITING_ON_YOU;
  if (!WAITING_ON_YOU) return;
  card.dataset.wyFor = id;
  const st = state(), s = st.set[id];
  const seg = (k: Notify) => `<button type="button" data-wy-notify="${k}" class="${s.notify === k ? "on" : ""}" aria-pressed="${s.notify === k}">${WAITING_WORDS.notifyTitle[k]}</button>`;
  const sw = (attr: string, on: boolean, label: string, words: string) =>
    `<span class="ctl-pair"><button type="button" class="mswitch${on ? " on" : ""}" role="switch" aria-checked="${on}" ${attr} aria-label="${label}"></button><span class="sw-t">${words}</span></span>`;
  const info = (t: string) => `<i class="idot" title="${t}">i</i>`;
  card.innerHTML =
    `<h4>${WAITING_WORDS.title} ${info(WAITING_WORDS.cardInfo)}</h4>` +
    `<div class="srow"><span>${WAITING_WORDS.switchLabel} ${info(`${WAITING_WORDS.switchInfo} ${WAITING_WORDS.cover}`)}</span>${sw("data-wy-on", s.on, WAITING_WORDS.switchLabel, s.on ? WAITING_WORDS.switchOn : WAITING_WORDS.switchOff)}</div>` +
    (s.blocked ? `<p class="g-note sub rline wy-amb">${WAITING_WORDS.blocked}</p>` : "") +
    (s.on && !s.blocked
      ? `<div class="srow seg-row wy-seg"><span>${WAITING_WORDS.notifications} ${info(WAITING_WORDS.notifyInfo)}</span><span class="switch small-switch" role="group" aria-label="${WAITING_WORDS.notifications}">${seg("off")}${seg("needsYou")}${seg("finished")}</span></div>` +
        (s.notify !== "off" ? `<div class="srow"><span>${WAITING_WORDS.sound} ${info(WAITING_WORDS.soundInfo)}</span>${sw("data-wy-sound", s.sound, WAITING_WORDS.sound, s.sound ? WAITING_WORDS.soundOn : WAITING_WORDS.soundOff)}</div>` : "")
      : "");
}

type Ask = "turnOn" | "turnOff" | "blocked";
/** The sheet over Settings (WaitingApproval): turning it on, two sentences, a collapsed Details with exactly what is
 *  added (read only), Cancel and Allow; turning it off, Cancel and Turn off; where Claude Code switches helpers off, why it
 *  can't be turned on, and Close. (The app asks Claude Code's version first: the demo's is new enough.) */
function openSheet(id: AccountId, ask: Ask) {
  const veil = document.querySelector<HTMLElement>("[data-wy-veil]");
  if (!veil) return;
  veil.dataset.wyFor = id; veil.dataset.wyAsk = ask;
  const name = escapeHTML(nameOf(id));   // (typed by the visitor, and drawn as HTML below)
  const title = ask === "turnOn" ? WAITING_WORDS.onTitle(name) : ask === "turnOff" ? WAITING_WORDS.offTitle(name) : WAITING_WORDS.blockedTitle;
  const text = ask === "turnOn" ? WAITING_WORDS.onText : ask === "turnOff" ? WAITING_WORDS.offText : `${WAITING_WORDS.blocked} ${WAITING_WORDS.blockedKeep}`;
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  veil.innerHTML = `<div class="dialog wy-sheet" role="alertdialog" aria-modal="true" aria-labelledby="wy-sheet-t"><b id="wy-sheet-t">${title}</b><p>${text}</p>` +
    (ask === "turnOn" ? `<details class="wy-det"><summary>${WAITING_WORDS.details}</summary><pre class="wy-diff">${detailsDiff(id).map((l) => `<span class="wy-d-${l.kind}">${esc(l.text)}</span>`).join("")}</pre></details>` : "") +
    `<div class="dialog-btns">` + (ask === "blocked"
      ? `<button type="button" class="pill small" data-wy-sheet="close">${WAITING_WORDS.close}</button>`
      : `<button type="button" class="pill small" data-wy-sheet="cancel">${WAITING_WORDS.cancel}</button>` +
        `<button type="button" class="disp xs trustlike sw-acc wy-allow" data-wy-sheet="yes"><em>${ask === "turnOn" ? WAITING_WORDS.allow : WAITING_WORDS.turnOff}</em></button>`) +
    `</div></div>`;
  veil.hidden = false;
  veil.querySelector<HTMLElement>(".dialog")?.scrollIntoView({ block: "center" });
  veil.querySelector<HTMLElement>("[data-wy-sheet='cancel'], [data-wy-sheet='close']")?.focus();
}
/** Closes the sheet; the Settings card is drawn again and the focus goes back to its switch. */
function closeSheet() {
  const veil = document.querySelector<HTMLElement>("[data-wy-veil]");
  if (!veil || veil.hidden) return;
  veil.hidden = true; veil.innerHTML = "";
  repaintAll();
  document.querySelector<HTMLElement>("[data-wy-on]")?.focus();
}

/** The notifications of the sessions that just arrived (WaitingWatch.step): the rows the choice notifies (Needs you: a
 *  permission or a question; + Finished: a turn that ended too), "Claude home: has a question · docs-site". Right after
 *  it's turned on, a profile's first look tells only of rows under 2 minutes old (cl_kit's Board, launchWindow), so the
 *  demo shows them then. Turned off, they're taken back. (The sound: none in the demo.) */
function notifyArrived(id: AccountId) {
  document.querySelector(".wy-nts")?.remove();
  const s = state().set[id];
  const tell = rowsOf(id).filter((r) => r.min < 2 && (s.notify === "finished" ? true : s.notify === "needsYou" ? needsYou(r) : false));
  if (!tell.length) return;
  const name = escapeHTML(nameOf(id));
  const box = document.createElement("div");
  box.className = "wy-nts"; box.setAttribute("role", "status"); box.dataset.wyFor = id;
  box.innerHTML = tell.map((r) => `<div class="wy-nt"><span class="wy-nt-ic" aria-hidden="true"><i style="height:62%"></i><i style="height:40%"></i></span>` +
    `<b>Claude ${name}: ${WAITING_WORDS.alert[r.reason]} · ${r.folder}</b><span>now</span></div>`).join("");   // (WaitingWatch.title)
  document.body.append(box);
  box.addEventListener("click", () => box.remove());
  setTimeout(() => box.remove(), 6000);
}

/** Redraws every card's part (the dashboard's cards carry a [data-wy-card] slot). */
export function paintWaitingCards() {
  document.querySelectorAll<HTMLElement>("[data-wy-card]").forEach((el) => {
    const html = cardWaitingHTML(el.dataset.wyCard as AccountId);
    if (el.innerHTML !== html) el.innerHTML = html;
    el.hidden = !html;
  });
}
const repaintAll = () => {
  paintWaitingCards();
  w.clMenuBar?.();
  const card = document.querySelector<HTMLElement>("[data-wy-settings]");
  if (card?.dataset.wyFor) paintWaitingSettings(card.dataset.wyFor as AccountId);
};

/** Registers the clicks once (the card's line and keys; the menu's "2 more" is the menu's own; the Settings card and its
 *  sheet) and paints the page that just loaded. */
export function initWaiting() {
  if (!WAITING_ON_YOU) return;
  paintWaitingCards();
  if (w.__clWaitingInit) return;
  w.__clWaitingInit = true;
  const move = (id: AccountId, dir: number) => {
    const s = state(), last = Math.max(0, ROWS[id].length - WINDOW), now = s.top[id] ?? 0, next = Math.min(last, Math.max(0, now + dir));
    if (next === now) return false;
    s.top[id] = next; paintWaitingCards();
    return true;
  };
  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    let b: HTMLElement | null;
    if ((b = t.closest("[data-wy-toggle]"))) {
      const id = b.dataset.wyToggle as AccountId, s = state();
      s.cardOpen[id] = !s.cardOpen[id];
      paintWaitingCards();
      document.querySelector<HTMLElement>(`[data-wy-toggle="${id}"]`)?.focus();
      return;
    }
    if ((b = t.closest("[data-wy-nav]"))) {
      const id = b.dataset.wyNav as AccountId, dir = Number(b.dataset.dir);
      move(id, dir);
      // the key keeps the focus while it can still move; at the end the other one takes it
      const keys = document.querySelectorAll<HTMLButtonElement>(`[data-wy-nav="${id}"]`);
      const same = [...keys].find((k) => k.dataset.dir === String(dir));
      (same && !same.disabled ? same : [...keys].find((k) => !k.disabled))?.focus();
      return;
    }
    // the card's whole "WAITING ON YOU" line opens and closes the list (not its up and down keys, handled above), after 26.12.0
    const line = t.closest<HTMLElement>(".wy:not(.wy-menu) > .wy-h");
    if (line && !t.closest("button")) {
      line.querySelector<HTMLElement>("[data-wy-toggle]")?.click();
      return;
    }
    if ((b = t.closest("[data-wy-filter]"))) { state().filter[b.dataset.wyFilter as AccountId] = b.dataset.f as Filter; state().top[b.dataset.wyFilter as AccountId] = 0; paintWaitingCards(); return; }
    // Settings ▸ Waiting on you
    const card = t.closest<HTMLElement>("[data-wy-settings]"), id = card?.dataset.wyFor as AccountId | undefined;
    if (card && id) {
      const s = state().set[id];
      if (t.closest("[data-wy-on]")) {
        // it asks first both ways (WaitingCard.flip): on, the approval (or why it can't be); off, Turn off
        openSheet(id, s.on ? "turnOff" : s.blocked ? "blocked" : "turnOn");
        return;
      }
      if ((b = t.closest("[data-wy-notify]"))) { s.notify = b.dataset.wyNotify as Notify; repaintAll(); return; }
      if (t.closest("[data-wy-sound]")) { s.sound = !s.sound; repaintAll(); return; }
    }
    const veil = t.closest<HTMLElement>("[data-wy-veil]");
    if ((b = t.closest("[data-wy-sheet]")) && veil) {
      const id2 = veil.dataset.wyFor as AccountId, s = state().set[id2], ask = veil.dataset.wyAsk as Ask;
      const yes = b.dataset.wySheet === "yes";
      closeSheet();
      if (yes && ask === "turnOn") {
        // on with the defaults (WaitingChoice()): Needs you, with the sound; its sessions show, and the new ones notify
        Object.assign(s, { on: true, notify: "needsYou", sound: true });
        repaintAll(); notifyArrived(id2);
      } else if (yes && ask === "turnOff") {
        s.on = false;
        if (document.querySelector<HTMLElement>(".wy-nts")?.dataset.wyFor === id2) document.querySelector(".wy-nts")?.remove();
        repaintAll();
      }
      document.querySelector<HTMLElement>("[data-wy-on]")?.focus();
      return;
    }
    if (veil && t === veil) closeSheet();   // a click outside the sheet: as Cancel
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });
}
