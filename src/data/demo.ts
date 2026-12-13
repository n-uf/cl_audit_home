// Demo data for the site's copy of the cl_audit window: three made-up profiles and their usage
// history. Generated at build time from a fixed seed, so it looks the same on every build, with dates
// that count back from the build day like the real app.
// "work" has its 5-hour limit full (26.10.11): its card shows when it's back, and its Dock icon is the countdown
// (public/img/acc/work-full.png, drawn by the app's Painter).
// 26.11.0: "home" (Max) has Fable's own weekly limit (a third row; Max, Ultra and premium Team/Enterprise seats have
// it, so the Team and Pro profiles don't); "work" is spending usage credits while its 5-hour limit is full.

export type AccountId = "home" | "work" | "side";

/** A profile's other accounts (26.11.18, "one-folder switching"): STANDBY. A profile is one Claude Code folder holding one
 *  signed-in account, the one in use, and the only one read. A standby account is remembered signed out, with no folder
 *  or sign-in of its own, so it has no limits to show anywhere: only its address, its plan and when it was last used
 *  on the profile (`lastInUse`, as AccountBook.ago says it). `lastWeek` is its week as last read when it left: kept
 *  only to order the offers (`offerOrder`), never shown. The demo's "work" has one with room, so while its own 5-hour
 *  limit is full its card's Switch account menu and the menu bar's offer team-2 first. */
export type Standby = { email: string; plan: string; lastInUse: string; lastWeek: number };
export const standby: Record<AccountId, Standby[]> = {
  home: [],
  work: [
    { email: "team-2@work.example", plan: "Team", lastInUse: "2 days ago", lastWeek: 30 },
    { email: "team-3@work.example", plan: "Team", lastInUse: "5 days ago", lastWeek: 88 },
  ],
  side: [],
};
/** Known to be full: its week was full when it left. */
const knownFull = (s: Standby) => s.lastWeek >= 100;
/** A profile's standby accounts in the order a full limit offers them (AccountBook.offerOrder): those not known to be
 *  full first, the least used by the week they left with first, then the most recently in use (the list's own order). */
export const offerOrder = (list: Standby[]) =>
  list.map((s, i) => [s, i] as const).sort(([a, i], [b, j]) => Number(knownFull(a)) - Number(knownFull(b)) || a.lastWeek - b.lastWeek || i - j).map(([s]) => s);
/** "217, 119, 87": a "#rrggbb" colour as the r, g, b a key's LED (--tint) takes. */
export const rgbOf = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
/** "team-2": an account's short name, its address before the @ (AccountNames.short). */
export const shortName = (email: string) => email.split("@")[0];

/** Usage credits as the usage reply has them (cl_audit's Credits; the Credits bar's rule is data/credits.mjs): on or not,
 *  run out, the amount spent and the spending cap in `currency` (null: not in the reply), and `old`: read a while ago (the
 *  bar is drawn grey). `credits` (the account's own field) is the amount on the "Using usage credits" line while they are
 *  being spent; this is the bar's, shown whenever they are on. */
export type CreditsOn = { enabled: boolean; out?: boolean; used: number | null; cap: number | null; currency: string; old?: boolean };

// (26.12.0) "work" spends usage credits with no spending cap, so its Credits bar is "$4.20 this month" with no bar; the
// dashboard's "Credits on" demo state gives "home" a cap (data/cardStates.ts). `weekResets`: Claude Code offers week resets
// on the profile's folder (WeekReset's gate, data/weekReset.mjs); no profile's does as built (Claude turns them on per
// account, and for most accounts it hasn't yet), only "home" in the "Week full" demo state.
export const accounts = [
  { id: "home" as AccountId, name: "home", label: "HOME", email: "you@example.com", plan: "Max", hex: "#d97757", color: "var(--acc-home)", tint: "t-orange",
    icon: "/img/acc/home-bars-orange.png", dir: "~/.claude", data: "~/Library/Application Support/Claude", five: 34, fiveWhen: "in 3 h 12 min", week: 12, weekWhen: "in 6 days", fiveLeftMin: 192, weekLeftMin: 6 * 1440 + 200, updated: "just now", winOpen: true,
    fable: 41 as number | null, fableLeftMin: 2 * 1440 + 620, credits: null as number | null, creditsOn: null as CreditsOn | null, weekResets: false, oldMin: null as number | null, jump: false as boolean, endedSince: null as string | null },
  { id: "work" as AccountId, name: "work", label: "WORK", email: "team-1@work.example", plan: "Team", hex: "#14b8a6", color: "var(--acc-work)", tint: "t-teal",
    icon: "/img/acc/work-full.png", dir: "~/.claude-work", data: "~/Library/Application Support/Claude-work", five: 100, fiveWhen: "in 1h 42m", week: 61, weekWhen: "in 3 days", fiveLeftMin: 102, weekLeftMin: 3 * 1440 + 300, updated: "1 min ago", winOpen: true,
    fable: null as number | null, fableLeftMin: 0, credits: 4.2 as number | null, creditsOn: { enabled: true, used: 4.2, cap: null, currency: "USD" } as CreditsOn | null, weekResets: false, oldMin: null as number | null, jump: false as boolean, endedSince: null as string | null },
  { id: "side" as AccountId, name: "side", label: "SIDE", email: "side@example.com", plan: "Pro", hex: "#8b5cf6", color: "var(--acc-side)", tint: "t-purple",
    icon: "/img/acc/side-statusBar.png", dir: "~/.claude-side", data: "~/Library/Application Support/Claude-side", five: 12, fiveWhen: "in 4 h 40 min", week: 40, weekWhen: "in 5 days", fiveLeftMin: 280, weekLeftMin: 5 * 1440 + 90, updated: "2 min ago", winOpen: false,
    fable: null as number | null, fableLeftMin: 0, credits: null as number | null, creditsOn: null as CreditsOn | null, weekResets: false, oldMin: null as number | null, jump: false as boolean, endedSince: null as string | null },
];

type Acc = (typeof accounts)[number];

// ── How old a profile's numbers are (after 26.12.0, StatusRecord OldNumbers, CardParts) ─────────────────────────────────
// `oldMin`: set while the demo shows the numbers as old (3 missed reads and at least 30 minutes): the card's badge says how
// old, the bars are hatched, the menu bar icon gets a warning triangle and its age. Otherwise the numbers are fresh, as old
// as `updated` says ("just now", "1 min ago", …).
/** Minutes since the profile's numbers were read: its own `updated` words, or `oldMin` while they are old. */
export const ageMin = (a: Pick<Acc, "updated" | "oldMin">) => a.oldMin ?? (parseInt(a.updated, 10) || 0);
/** "43 min", "2 h 10 min", "14 h", "2 d": how old, as OldNumbers.span says it. */
export function oldSpan(min: number) {
  if (min < 60) return `${min} min`;   // words: SEO (the app's, OldNumbers.span)
  if (min < 600) return `${Math.floor(min / 60)} h ${min % 60} min`;   // (the app says "2 h 0 min" too)
  if (min < 1440) return `${Math.floor(min / 60)} h`;
  return `${Math.floor(min / 1440)} d`;
}
/** "14:02": the clock time `min` minutes ago. */
export const clockAgo = (min: number, now = new Date()) => {
  const d = new Date(now.getTime() - min * 60000);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
/** The card's read badge: "Updated 14:02" (its help says "12 min ago"), or "43 min old" once the numbers are old. */
export const updatedBadge = (a: Pick<Acc, "updated" | "oldMin"> & { endedSince?: string | null }) =>
  a.endedSince != null ? noPlanBadgeBottom(a.endedSince)
  : a.oldMin != null ? `${oldSpan(a.oldMin)} old` : `Updated ${clockAgo(ageMin(a))}`;   // words: SEO (the app's, CardParts)
/** The menu's header and the Dock panel's age line, as the app says them: "Updated 14:02 · 12 min ago"; the Dock panel's with old
 *  numbers "Updated 14:02 · 43 min old", the age in amber (AgoButton); the menu's header shows it for fresh numbers only. */
export const updatedLine = (a: Pick<Acc, "updated" | "oldMin">) => `Updated ${clockAgo(ageMin(a))} · ${a.oldMin != null ? `<span class="amber">${oldSpan(a.oldMin)} old</span>` : ageMin(a) < 1 ? "just now" : `${oldSpan(ageMin(a))} ago`}`;   // words: SEO (the app's, Details)
/** Old numbers' amber line under the bars: "Numbers from 14:02 · the usage service is busy, next try in 2 min" (NumbersLine). */
export const numbersWords = (a: Pick<Acc, "oldMin">) => `Numbers from ${clockAgo(a.oldMin ?? 0)} · the usage service is busy, next try in 2 min`;   // words: SEO (the app's, OldNumbers.line)
// ── A plan that ended (after 26.12.0, StatusRecord NoPlanWords) ───────────────────────────────────────────────────────────
// `endedSince`: set while the demo shows a profile whose account has no Claude plan any more ("11 Dec", the day as the app
// says it): nothing is read for it, and every surface says so in these words in place of bars, ring or numbers.
/** The words of the app's NoPlanWords, for a profile's account whose plan ended on `since` ("11 Dec"). */
export const NO_PLAN_WORDS = {   // words: SEO (the app's, NoPlanWords)
  /** After the label, in place of the icon (the menu bar icon, and the Dock icon's tile, drawn on the card): "SIDE ended". */
  ended: "ended",
  /** The plan badge's top. */
  badgeTop: "NO PLAN",
  /** Under the account row (the profile menu). */
  underRow: "No plan to read",
};
/** The plan badge's bottom: "SINCE 11 DEC". */
export const noPlanBadgeBottom = (since: string) => `SINCE ${since.toUpperCase()}`;
/** The profile menu's line, in place of the limits: "Plan ended · no Claude plan on this account since 11 Dec". */
export const noPlanMenuLine = (since: string) => `Plan ended · no Claude plan on this account since ${since}`;
/** The limits area's one muted line (the card; the app's Dock panel has it too). */
export const noPlanLimitsLine = (since: string) => `This account's plan ended on ${since}. Its limits come back when it has a plan again.`;

/** The demo states with numbers (data/cardStates.ts, a state's `figures`: Credits on, Week full) change a profile's own
 *  figures, so its card, its menu bar menu and its Dock panels all draw them, from these same objects. The profile's
 *  figures as built are kept, and each change starts from them. */
const builtFigures = accounts.map((a) => ({ ...a }));
const figuresNow: Partial<Record<AccountId, string>> = {};
/** Puts a profile's figures as a demo state has them (`patch`), or back as built (null); true when anything changed. */
export function setFigures(id: AccountId, patch: Partial<Acc> | null) {
  const stamp = patch ? JSON.stringify(patch) : "";
  if ((figuresNow[id] ?? "") === stamp) return false;
  const i = accounts.findIndex((a) => a.id === id);
  Object.assign(accounts[i], builtFigures[i], patch ?? {});
  figuresNow[id] = stamp;
  return true;
}
/** Why a profile has no weekly reading while a demo state shows it (data/cardStates.ts, a state's `noReading`), for the Capacity
 *  card, which counts a profile only with one (cl_audit Sources/Capacity.swift line(), StatusRecord.current):
 *  - signedOut: signed out or the sign-in expired. `current()` drops every number of such a record: "Signed out", not counted;
 *  - otherAccount: the sign-in is on another account than the folder's, so its numbers were read for another one: not counted;
 *  - none: nothing was read yet (the Keychain refused it, a sign-in in a form it can't read, a reading held back until its
 *    account is known): "No weekly reading yet", not counted.
 *  The profile keeps its plan and its payment, so its renewal and the month's sum stay. */
export type NoReading = "signedOut" | "otherAccount" | "none";
const noReadingNow: Partial<Record<AccountId, NoReading>> = {}, noReadingWordsNow: Partial<Record<AccountId, string>> = {};
export const noReadingOf = (id: AccountId): NoReading | null => noReadingNow[id] ?? null;
/** The card's heading for it ("Terminal is signed out"), which the menu bar menu says too (MenuBarRow.signInWords); "" without one. */
export const noReadingWords = (id: AccountId): string => noReadingWordsNow[id] ?? "";
/** Sets a profile's reason (null: it has a reading) and its heading; true when either changed. */
export function setNoReading(id: AccountId, why: NoReading | null, words = "") {
  if ((noReadingNow[id] ?? null) === why && (noReadingWordsNow[id] ?? "") === words) return false;
  if (why) { noReadingNow[id] = why; noReadingWordsNow[id] = words; } else { delete noReadingNow[id]; delete noReadingWordsNow[id]; }
  return true;
}

/** What a profile's figures are now ("" as built): what's drawn from them is drawn again when it changes. */
export const figuresStamp = (id: AccountId) => figuresNow[id] ?? "";

// ── a small seeded random generator (mulberry32) ──────────────────────
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How busy each profile is at each hour of the day (0…1). */
function profile(id: AccountId, hour: number, weekday: number): number {
  const weekend = weekday === 0 || weekday === 6;
  if (id === "work") return weekend ? 0 : hour >= 9 && hour <= 18 ? (hour === 13 ? 0.4 : 0.85) : hour >= 19 && hour <= 21 ? 0.15 : 0;
  if (id === "home") return hour >= 19 && hour <= 23 ? 0.8 : hour <= 1 ? 0.45 : weekend && hour >= 11 ? 0.6 : 0;
  return hour >= 21 || hour <= 1 ? 0.35 : weekend && hour >= 14 && hour <= 18 ? 0.5 : 0.03;
}

const TOKENS_PER_REPLY: Record<AccountId, number> = { home: 31000, work: 26000, side: 22000 };

export type Counts = Partial<Record<AccountId, number>>;

const DAY = 86400000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const today = startOfDay(new Date());
const nowHour = 10; // the demo "now": mid-morning, so today is partly filled

/** Replies per profile for each day (rows) and hour (columns), oldest day first. */
function history(days: number) {
  const r = rng(20261023);
  const rows: { date: Date; hours: Counts[] }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today.getTime() - i * DAY);
    const hours: Counts[] = [];
    for (let h = 0; h < 24; h++) {
      const c: Counts = {};
      if (i === 0 && h > nowHour) { hours.push(c); continue; }
      for (const a of accounts) {
        const p = profile(a.id, h, date.getDay());
        if (p > 0 && r() < p) c[a.id] = Math.round(4 + r() * 26 * p);
      }
      hours.push(c);
    }
    rows.push({ date, hours });
  }
  return rows;
}

const sum = (c: Counts) => Object.values(c).reduce((a, b) => a + (b ?? 0), 0);

/** The profiles' colours averaged by their reply counts, at a strength that follows the count. */
function cellColor(c: Counts, max: number): string | null {
  const total = sum(c);
  if (!total) return null;
  let r = 0, g = 0, b = 0;
  for (const a of accounts) {
    const n = c[a.id] ?? 0;
    if (!n) continue;
    r += parseInt(a.hex.slice(1, 3), 16) * n; g += parseInt(a.hex.slice(3, 5), 16) * n; b += parseInt(a.hex.slice(5, 7), 16) * n;
  }
  const alpha = 0.18 + 0.82 * Math.min(1, total / max);
  return `rgba(${Math.round(r / total)},${Math.round(g / total)},${Math.round(b / total)},${alpha.toFixed(2)})`;
}

export function formatTokens(n: number): string {
  return n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : `${n}`;
}

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type Range = "24h" | "7d" | "30d";

let cached: ReturnType<typeof history> | null = null;
const pick = (c: Counts, ids: AccountId[]): Counts => Object.fromEntries(ids.filter((id) => c[id]).map((id) => [id, c[id]]));

export const allIds = accounts.map((a) => a.id);

/** Everything one range of the dashboard shows, for the selected profiles only. */
export function range(kind: Range, ids: AccountId[] = allIds) {
  const days = kind === "24h" ? 2 : kind === "7d" ? 7 : 30;
  cached ??= history(30);
  const rows = cached.slice(30 - days).map((d) => ({ date: d.date, hours: d.hours.map((c) => pick(c, ids)) }));
  const max = Math.max(1, ...rows.flatMap((d) => d.hours.map(sum)));
  const heat = rows.map((d) => ({
    label: days > 10 ? `${d.date.getDate()} ${MON[d.date.getMonth()]}` : `${WD[d.date.getDay()]} ${d.date.getDate()}`,
    cells: d.hours.map((c) => cellColor(c, max)),
  }));

  // bars: per day, or per hour for 24 h
  const bars = kind === "24h"
    ? rows.flatMap((d) => d.hours.map((c, h) => ({ label: `${String(h).padStart(2, "0")}`, show: h % 6 === 0, parts: tokens(c) })))
    : rows.map((d, i) => ({ label: `${WD[d.date.getDay()]} ${d.date.getDate()}`, show: days <= 7 || i % 3 === 0, parts: tokens(d.hours.reduce(add, {})) }));
  const top = niceMax(Math.max(1, ...bars.map((b) => b.parts.reduce((a, p) => a + p.tokens, 0))));
  const replies = rows.reduce((a, d) => a + d.hours.reduce((x, c) => x + sum(c), 0), 0);
  const total = bars.reduce((a, b) => a + b.parts.reduce((x, p) => x + p.tokens, 0), 0);
  return { kind, days, heat, bars, top, replies, total, title: kind === "24h" ? "Tokens per hour" : "Tokens per day" };
}

function add(a: Counts, b: Counts): Counts {
  const o: Counts = { ...a };
  for (const k of Object.keys(b) as AccountId[]) o[k] = (o[k] ?? 0) + (b[k] ?? 0);
  return o;
}

function tokens(c: Counts) {
  // each profile's series in its own colour as set in Settings (26.11.85, ProfileLED.seriesColors)
  return accounts.map((a) => ({ id: a.id, hex: a.color, tokens: (c[a.id] ?? 0) * TOKENS_PER_REPLY[a.id] })).filter((p) => p.tokens > 0);
}

/** A round axis top: 1, 2, 2.5 or 5 × 10^n, with three steps. */
function niceMax(v: number) {
  const step = v / 3, pow = 10 ** Math.floor(Math.log10(step));
  const m = [1, 2, 2.5, 5, 10].find((x) => x * pow >= step) ?? 10;
  return m * pow * 3;
}

/** "Where it goes" per demo profile; the dashboard combines the selected ones by their tokens. */
type Share = [string, number, string];
/** A demo profile's share of tokens per model (for the CSV and the cost estimate). */
export const modelShares = (id: AccountId): [string, number][] => perAccount[id].models.map(([m, s]) => [m, s]);
const perAccount: Record<AccountId, { projects: Share[]; models: Share[]; surfaces: Share[] }> = {
  home: {
    projects: [["recipe-site", 0.6, "var(--acc-home)"], ["notes", 0.25, "var(--acc-home)"], ["other", 0.15, "#8e8e93"]],
    models: [["Opus", 0.6, "#c026d3"], ["Sonnet", 0.35, "#3b82f6"], ["Haiku", 0.05, "#22c55e"]],
    surfaces: [["Desktop Code tab", 0.55, "#f59e0b"], ["Terminal", 0.35, "#3b82f6"], ["VS Code", 0.1, "#8e8e93"]],
  },
  work: {
    projects: [["web-app", 0.45, "var(--acc-work)"], ["api", 0.35, "var(--acc-work)"], ["infra", 0.2, "var(--acc-work)"]],
    models: [["Opus", 0.8, "#c026d3"], ["Sonnet", 0.18, "#3b82f6"], ["Haiku", 0.02, "#22c55e"]],
    surfaces: [["Terminal", 0.45, "#3b82f6"], ["Desktop Code tab", 0.35, "#f59e0b"], ["VS Code", 0.15, "#8e8e93"], ["SDK apps", 0.05, "#14b8a6"]],
  },
  side: {
    projects: [["plant-app", 0.7, "var(--acc-side)"], ["landing-page", 0.2, "var(--acc-side)"], ["other", 0.1, "#8e8e93"]],
    models: [["Sonnet", 0.6, "#3b82f6"], ["Opus", 0.3, "#c026d3"], ["Haiku", 0.1, "#22c55e"]],
    surfaces: [["Desktop Code tab", 0.6, "#f59e0b"], ["Terminal", 0.4, "#3b82f6"]],
  },
};

export function breakdown(kind: Range, ids: AccountId[] = allIds) {
  const r = range(kind, ids);
  const weight: Partial<Record<AccountId, number>> = {};
  for (const b of r.bars) for (const p of b.parts) weight[p.id as AccountId] = (weight[p.id as AccountId] ?? 0) + p.tokens;
  const total = Object.values(weight).reduce((a, b) => a + (b ?? 0), 0) || 1;
  const merge = (key: "projects" | "models" | "surfaces", top: number): Share[] => {
    const m = new Map<string, [number, string]>();
    for (const id of ids) for (const [name, share, hex] of perAccount[id][key]) {
      const w = ((weight[id] ?? 0) / total) * share;
      const prev = m.get(name);
      m.set(name, [(prev?.[0] ?? 0) + w, prev?.[1] ?? hex]);
    }
    return [...m.entries()].map(([name, [share, hex]]) => [name, share, hex] as Share).sort((a, b) => b[1] - a[1]).slice(0, top);
  };
  return { projects: merge("projects", 6), models: merge("models", 4), surfaces: merge("surfaces", 4) };
}

/** Demo conversations for each profile's Claude window and Claude Code (illustrations). */
export const chats: Record<AccountId, { desktop: { title: string; turns: [("you" | "claude"), string][] }; code: { ask: string; steps: string[]; done: string } }> = {
  home: {
    desktop: {
      title: "Weekend in Lviv",
      turns: [
        ["you", "Plan a relaxed weekend in Lviv for two: coffee, old town, one good dinner."],
        ["claude", "Saturday: start with coffee near Rynok Square, walk the old town and climb the Town Hall tower before lunch. Evening: book dinner somewhere small near the Opera House.\n\nSunday: a slow breakfast, the Lychakiv Cemetery walk, and the afternoon free."],
        ["you", "Make Sunday a bit lazier."],
      ],
    },
    code: { ask: "add dark mode to the recipe site", steps: ["Read src/styles/theme.css", "Edited src/styles/theme.css (+42 −3)", "Edited src/components/Header.tsx (+11)"], done: "Dark mode follows the system setting, with a toggle in the header." },
  },
  work: {
    desktop: {
      title: "Review comments on PR 214",
      turns: [
        ["you", "Summarise the review comments on PR 214 and group them by file."],
        ["claude", "api/billing.ts — two comments: handle a missing currency, and add a test for refunds.\n\nweb/Invoice.tsx — one comment: the total should use the shared money formatter.\n\nNothing blocking; all three are small."],
        ["you", "Draft replies for the billing ones."],
      ],
    },
    code: { ask: "fix the failing refund test in api/billing", steps: ["Ran npm test -- billing (1 failed)", "Read api/billing.ts", "Edited api/billing.ts (+6 −2)", "Ran npm test -- billing (24 passed)"], done: "Refunds without a currency now fall back to the invoice currency." },
  },
  side: {
    desktop: {
      title: "Names for a plant app",
      turns: [
        ["you", "Ten short names for an app that reminds you to water your plants."],
        ["claude", "Sprout, Drizzle, Leafy, Thirsty, Greenday, Potter, Dewdrop, Mossy, Bloomer, Sip."],
        ["you", "Which ones are easiest to say out loud?"],
      ],
    },
    code: { ask: "scaffold the plant reminder app", steps: ["Created app/ (Expo, TypeScript)", "Created app/src/plants.ts", "Ran npm install (312 packages)"], done: "The app starts with npx expo start; plants live in app/src/plants.ts." },
  },
};
