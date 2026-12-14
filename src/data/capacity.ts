// Capacity across accounts, the demo's model (cl_audit after 26.12.0: Sources/Capacity.swift, CapacityPace.swift,
// CapacityTimeline.swift, CapacityCard.swift; Modules/audit_ui/CapacityWords.swift). What is left across the accounts, in one
// unit: a share of one week of the plan you compare with (Settings ▸ General ▸ Capacity ▸ Compare with; Ultra as built, where
// a Max week is 50% and a Pro week 10%). Pure: values in, values out, the clock passed in.
//
// The figures are the demo's own, so the card agrees with the dashboard's profile cards: each profile's week now (the card's
// percent and "resets in"), its plan, and its usage credits. What the demo has no record of (the app reads the limit history and
// the plan's tier) is made up: each counted profile has a fixed demo pace (DEMO_RATE, a steady use per day, below what would fill
// its week), the next 7 days and the past 2 are drawn from the same rates, and the prices are the Billing card's (data/billing.ts:
// Max $100, Pro $20; a team seat is paid by its organisation and its size is not in Claude Code's record, so the demo's Team
// profile is listed and not counted, as the app does). A demo state with no weekly reading (cardStates.ts `noReading`) takes a
// profile out of the sum, as the app's reader does (demo.ts NoReading). No imports of the page's own prefs: the caller says the
// profiles' order and names (`Who`), so this file runs under node for the tests.
import { accounts, ageMin, noReadingOf, type AccountId, type NoReading } from "./demo";
import { BILLING, MONTH, dayWords, money, priceFor, renewsAt, sumWords, type Typed } from "./billing";

// ── What Settings ▸ General ▸ Capacity chooses ───────────────────────────────────────────────────────────────────────
export type Compared = "ultra" | "max" | "pro";
export type Place = "top" | "firstCard" | "aboveHistory" | "topStrip" | "off";
export type MenuBarItem = "always" | "whenLow" | "off";
export type CapPrefs = { compared: Compared; place: Place; menuBar: MenuBarItem; below: number; launcher: boolean };

/** A plan's weekly multiple of Pro's week (Capacity.ComparedPlan.weeklyMultiple). */
export const COMPARED: [Compared, string, number][] = [["ultra", "Ultra", 10], ["max", "Max", 5], ["pro", "Pro", 1]];
/** As Settings ▸ General ▸ Capacity words them (Capacity.Placement.title, MenuBarItem.title). */
export const PLACES: [Place, string][] = [["top", "Top of the Dashboard"], ["firstCard", "First card"], ["aboveHistory", "Above usage history"], ["topStrip", "Top panel"], ["off", "Off"]];
export const MENU_BAR: [MenuBarItem, string][] = [["always", "Always"], ["whenLow", "Only when little is left"], ["off", "Off"]];
export const CAP_DEFAULTS: CapPrefs = { compared: "ultra", place: "top", menuBar: "always", below: 30, launcher: true };

const KEY = "cl_audit.capacity";
export function loadCap(): CapPrefs {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    if (v && typeof v === "object") {
      return {
        compared: COMPARED.some(([k]) => k === v.compared) ? v.compared : CAP_DEFAULTS.compared,
        place: PLACES.some(([k]) => k === v.place) ? v.place : CAP_DEFAULTS.place,
        menuBar: MENU_BAR.some(([k]) => k === v.menuBar) ? v.menuBar : CAP_DEFAULTS.menuBar,
        below: Number.isInteger(v.below) && v.below >= 1 && v.below <= 999 ? v.below : CAP_DEFAULTS.below,
        launcher: typeof v.launcher === "boolean" ? v.launcher : CAP_DEFAULTS.launcher,
      };
    }
  } catch {}
  return { ...CAP_DEFAULTS };
}
export function saveCap(p: Partial<CapPrefs>) {
  try { localStorage.setItem(KEY, JSON.stringify({ ...loadCap(), ...p })); } catch {}
}
/** The accounts Settings ▸ General ▸ Billing's "capacity" switch has off (build 2077): left out of everything Capacity adds up. */
const OFF_KEY = "cl_audit.capacityOff";
export function loadCapOff(): AccountId[] {
  try {
    const v = JSON.parse(localStorage.getItem(OFF_KEY) || "[]");
    if (Array.isArray(v)) return accounts.map((a) => a.id).filter((id) => v.includes(id));
  } catch {}
  return [];
}
export function saveCapOff(ids: AccountId[]) {
  try { localStorage.setItem(OFF_KEY, JSON.stringify(ids)); } catch {}
}
/** The accounts whose "billing" switch in Billing is off (the plan is cancelled: its day is an end, not a payment) and the prices typed in
 *  Billing over a list price; both kept in this browser, so the Dashboard's card counts what Settings says. */
const BILL_OFF_KEY = "cl_audit.billingOff", TYPED_KEY = "cl_audit.typedPrices";
export function loadBillOff(): AccountId[] {
  try {
    const v = JSON.parse(localStorage.getItem(BILL_OFF_KEY) || "[]");
    if (Array.isArray(v)) return accounts.map((a) => a.id).filter((id) => v.includes(id));
  } catch {}
  return [];
}
export function saveBillOff(ids: AccountId[]) {
  try { localStorage.setItem(BILL_OFF_KEY, JSON.stringify(ids)); } catch {}
}
export function loadTyped(): Typed {
  const out: Typed = {};
  try {
    const v = JSON.parse(localStorage.getItem(TYPED_KEY) || "{}");
    for (const a of accounts) if (typeof v?.[a.id] === "number" && Number.isFinite(v[a.id]) && v[a.id] >= 0) out[a.id] = v[a.id];
  } catch {}
  return out;
}
export function saveTyped(t: Typed) {
  try { localStorage.setItem(TYPED_KEY, JSON.stringify(t)); } catch {}
}
const multiple = (c: Compared) => COMPARED.find(([k]) => k === c)![2];
export const comparedTitle = (c: Compared) => COMPARED.find(([k]) => k === c)![1];
/** "Ultra = 100% · Max = 50% · Pro = 10%": what each plan's full week is worth against the compared plan (Capacity.planSizesLine). */
export const planSizesLine = (c: Compared) => COMPARED.map(([, n, m]) => `${n} = ${Math.round((m / multiple(c)) * 100)}%`).join(" · ");

// ── Words (CapacityWords) ─────────────────────────────────────────────────────────────────────────────────────────────
/** A percent of the compared plan's week, to the whole percent; "<1%" for what is left but under one half of one. */
export function percent(v: number) {
  if (!Number.isFinite(v)) return "–";
  const r = Math.round(v);
  if (r <= 0) return v > 0 ? "<1%" : "0%";
  return `${Math.min(r, 99999)}%`;
}
/** "+95%", "−50%" (a true minus sign), "±0%". */
export function change(v: number) {
  const r = Math.min(Math.abs(Math.round(v)), 99999);
  if (r === 0) return v === 0 ? "±0%" : v > 0 ? "+<1%" : "−<1%";
  return (v > 0 ? "+" : "−") + `${r}%`;
}
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const hm = (d: Date) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
/** "Sat 09:00": the weekday and the time. */
export const moment = (d: Date) => `${WD[d.getDay()]} ${hm(d)}`;
export const weekday = (d: Date) => WD[d.getDay()];
/** How long ago: "just now", "2 min ago", "3 h ago", "2 days ago". */
export function ago(min: number) {
  const m = Math.max(0, Math.floor(min));
  return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 48 * 60 ? `${Math.floor(m / 60)} h ago` : `${Math.floor(m / 1440)} days ago`;
}
/** "an Ultra week", "a Max week". */
export const weekOf = (plan: string) => (/^[AEIOUaeiou]/.test(plan) ? "an " : "a ") + plan + " week";

// ── The accounts ─────────────────────────────────────────────────────────────────────────────────────────────────────
/** The demo's steady use of each counted profile, in points of its own week a day: a fixed pace below what would fill its week
 *  (home's Max week lasts over 16 days at this rate, side's Pro week 25), so the card reads covered and never over its own
 *  ceiling. The next 7 days and the past 2 are drawn from these same rates. */
export const DEMO_RATE: Record<AccountId, number> = { home: 6, work: 0, side: 4 };
/** A plan's weekly multiple of Pro's week; nil when Claude Code's record doesn't say (a standard Team seat has no usage tier). */
const planMultiple = (plan: string): number | null => (plan === "Ultra" ? 10 : plan === "Max" ? 5 : plan === "Pro" ? 1 : null);

export type Run = { t: string; k?: "strong" | "good" | "caution" | "muted" | "name" };
export type Line = {
  id: AccountId; name: string; plan: string;
  /** What a full week of it is worth against the compared plan (0.5 for a Max against Ultra); null: not known. */
  size: number | null;
  /** Percent of its own week used; null: no reading. */
  used: number | null;
  /** Minutes since it was read. */
  readMin: number; stale: boolean;
  resetsAt: Date | null;
  isFull: boolean;
  counted: boolean;
  /** Billing's "capacity" switch is off for it: listed, never added up (an ended plan has no switch). */
  switchedOff: boolean;
  /** Why there is no weekly reading (a demo state, demo.ts NoReading); null: there is one, or the plan ended. */
  noReading: NoReading | null;
  noPlan: boolean; endedSince: string | null;
  /** What the plan costs a month: the price typed in Billing, else the plan's list price; null for a seat of an organisation and a plan of no known size. */
  price: number | null; renewAt: Date | null; org: boolean;
  /** Billing's "billing" switch is off: the plan is cancelled, so its day is an end, not a payment. */
  cancelled: boolean;
  credits: number;
  /** Used per day, in points of its own week (the demo's pace for it). */
  rate: number | null;
  left: number | null; capacity: number | null;
};
const STALE_AFTER = 30;   // minutes (Capacity.staleAfter)
const FULL_BELOW = 0.5;   // points of its own week (Capacity.fullBelow)

/** The profiles as the page has them: the order they are in (the Dashboard's cards, which a drag changes) and the names. */
export type Who = {
  order: AccountId[]; names: Partial<Record<AccountId, string>>;
  /** The moment the page was opened. The demo says "resets in 1 d 6 h" as of then, so a reset is a fixed moment from here on and the
   *  countdown to it runs down while the page stays open (default: `now`, which is right for a page that is built once). */
  since?: Date;
  /** The profiles whose "capacity" switch in Settings ▸ General ▸ Billing is off. */
  off?: AccountId[];
  /** The profiles whose "billing" switch is off (cancelled), and the prices typed over a list price. */
  cancelled?: AccountId[]; typed?: Typed;
};

/** The profiles' lines, in the profiles' order, from the demo's accounts as they are now (a demo state may have changed them).
 *  `who` is the visitor's own order and names; the profiles as built without it. */
export function lines(now: Date, c: Compared, who?: Who): Line[] {
  const order = who?.order ?? accounts.map((a) => a.id);
  const rank = (id: AccountId) => { const i = order.indexOf(id); return i < 0 ? order.length : i; };
  return [...accounts].sort((a, b) => rank(a.id) - rank(b.id)).map((a) => {
    const ended = a.endedSince != null;
    const why = ended ? null : noReadingOf(a.id);
    const mult = planMultiple(a.plan);
    const size = mult == null ? null : mult / multiple(c);
    const bill = BILLING[a.id];
    // a reading: none while the plan ended or a state says there is none (the record carries no number then)
    const used = ended || why ? null : a.week;
    const readMin = ageMin(a);
    const rate = used != null && DEMO_RATE[a.id] > 0 ? DEMO_RATE[a.id] : null;
    const switchedOff = !ended && !!who?.off?.includes(a.id);
    const counted = size != null && used != null && !switchedOff;
    return {
      id: a.id, name: who?.names[a.id]?.trim() || a.name, plan: a.plan, size, used, readMin, stale: readMin > STALE_AFTER,
      resetsAt: used == null ? null : new Date((who?.since ?? now).getTime() + a.weekLeftMin * 60000),
      isFull: used != null && used < FULL_BELOW, counted, switchedOff, noReading: why, noPlan: ended, endedSince: a.endedSince,
      price: ended || bill.org ? null : priceFor(a.plan, who?.typed?.[a.id]), org: bill.org,
      renewAt: ended ? null : renewsAt(a.id, who?.since ?? now),
      cancelled: !ended && !bill.org && !!who?.cancelled?.includes(a.id),
      credits: why === "signedOut" || why === "none" || !a.creditsOn?.enabled || !a.creditsOn.used ? 0 : a.creditsOn.used,
      rate,
      left: counted ? (100 - used!) * size! : null,
      capacity: counted ? size! * 100 : null,
    };
  });
}

// ── The pace and the timeline ────────────────────────────────────────────────────────────────────────────────────────
export type Pace = { perWeek: number; perDay: number; byAccount: Map<AccountId, number>; accounts: number; of: number };
/** What is used across the counted accounts, in the unit a day (CapacityPace): an account's own use so far over the days gone. */
export function pace(ls: Line[]): Pace | null {
  const counted = ls.filter((l) => l.counted);
  const by = new Map<AccountId, number>();
  for (const l of counted) if (l.rate != null) by.set(l.id, l.rate * l.size!);
  if (!by.size) return null;
  const perDay = [...by.values()].reduce((a, b) => a + b, 0);
  return { perWeek: perDay * 7, perDay, byAccount: by, accounts: by.size, of: counted.length };
}

export type Pt = { at: number; v: number };
export type Event = { at: number; kind: "reset" | "renewal"; id: AccountId; name: string; change: number; price: number | null };
export type Cover = { kind: "covered" } | { kind: "short"; from: number } | { kind: "unknown" };
export type Timeline = { from: number; to: number; events: Event[]; past: Pt[]; future: Pt[]; ceiling: Pt[]; cover: Cover; nextBack: Event | null };
const DAY = 86400000;

/** What changes in what is left over the next 7 days at your pace (Capacity.timeline): every counted account projected on its
 *  own, the line their sum. It falls with the pace, jumps up at the resets, and stays between 0 and what there'd be if every
 *  account were full. A renewal is a mark with its price and changes nothing. */
export function timeline(ls: Line[], pc: Pace | null, now: Date, days = 7): Timeline {
  const t0 = now.getTime(), to = t0 + days * DAY;
  const perDay = pc?.perDay ?? 0;
  const eps = 1e-9 * Math.max(1, perDay);
  type A = { l: Line; cap: number; left: number; rate: number; next: number | null };
  const as: A[] = ls.filter((l) => l.counted && l.resetsAt).map((l) => ({ l, cap: l.capacity!, left: l.left!, rate: Math.max(0, pc?.byAccount.get(l.id) ?? 0), next: l.resetsAt!.getTime() }));
  const events: Event[] = [];
  for (const l of ls) if (l.renewAt && !l.cancelled && l.renewAt.getTime() > t0 && l.renewAt.getTime() <= to) events.push({ at: l.renewAt.getTime(), kind: "renewal", id: l.id, name: l.name, change: 0, price: l.price });
  let t = t0;
  const ceiling = as.reduce((s, a) => s + a.cap, 0);
  const total = () => as.reduce((s, a) => s + a.left, 0);
  let future: Pt[] = [{ at: t, v: total() }];
  let runsOut: number | null = total() <= eps && perDay > 0 && as.length ? t : null;
  for (let steps = 0; t < to && steps < 20000; steps++) {
    const take = as.map(() => 0);
    const active = as.map((_, i) => i).filter((i) => as[i].left > eps);
    if (perDay > 0 && active.length) {
      const rates = active.reduce((s, i) => s + as[i].rate, 0), sizes = active.reduce((s, i) => s + as[i].left, 0);
      for (const i of active) take[i] = perDay * (rates > 0 ? as[i].rate / rates : as[i].left / sizes);
    }
    let next = to;
    as.forEach((a, i) => {
      if (a.next != null) next = Math.min(next, a.next);
      if (take[i] > 0) next = Math.min(next, t + (a.left / take[i]) * DAY);
    });
    next = Math.max(next, t);
    const dt = (next - t) / DAY;
    as.forEach((a, i) => {
      if (take[i] > 0 && t + (a.left / take[i]) * DAY <= next) a.left = 0;
      else a.left = Math.max(0, a.left - take[i] * dt);
      if (a.left < eps) a.left = 0;
    });
    t = next;
    const before = total();
    if (runsOut == null && perDay > 0 && before <= eps) runsOut = t;
    future.push({ at: t, v: before });
    let changed = false;
    for (const a of as) {
      if (a.next != null && a.next <= t) {
        events.push({ at: a.next, kind: "reset", id: a.l.id, name: a.l.name, change: Math.max(0, a.cap - a.left), price: null });
        a.left = a.cap; a.next += 7 * DAY; changed = true;
      }
    }
    if (changed) future.push({ at: t, v: total() });
  }
  future = simplified(future);
  events.sort((a, b) => a.at - b.at || (a.kind === "reset" ? 0 : 1) - (b.kind === "reset" ? 0 : 1) || a.name.localeCompare(b.name));
  const nextBack = events.find((e) => e.kind === "reset" && e.change > 0) ?? null;
  const cover: Cover = perDay <= 0 ? { kind: "unknown" } : runsOut != null ? { kind: "short", from: runsOut } : { kind: "covered" };
  const leftNow = future[0]?.v ?? 0;
  return { from: t0, to, events, past: pastSeries(ls, t0, leftNow), future, ceiling: [{ at: t0, v: ceiling }, { at: to, v: ceiling }], cover, nextBack };
}

/** The points with the ones that lie on the straight line between their neighbours (and repeats) taken out. */
function simplified(pts: Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const p of pts) {
    const l = out[out.length - 1];
    if (l && l.at === p.at && l.v === p.v) continue;
    out.push(p);
    while (out.length >= 3) {
      const a = out[out.length - 3], b = out[out.length - 2], c = out[out.length - 1];
      const t1 = b.at - a.at, t2 = c.at - b.at;
      if (!(t1 > 0 && t2 > 0)) break;
      const s1 = (b.v - a.v) / t1, s2 = (c.v - b.v) / t2;
      if (Math.abs(s1 - s2) > 1e-9 * Math.max(1, Math.abs(s1), Math.abs(s2))) break;
      out.splice(out.length - 2, 1);
    }
  }
  return out;
}

/** The last 2 days as they were: drawn from the same fixed rates as the next 7 (the demo has no record of readings). Back from now
 *  an account's capacity rises by its rate until the reset that began its week, where it stood at the end of the week before
 *  (its full capacity less a week's use at that rate) and rises again, every half hour. */
function pastSeries(ls: Line[], t0: number, leftNow: number): Pt[] {
  const cs = ls.filter((l) => l.counted && l.resetsAt);
  if (!cs.length) return [];
  const out: Pt[] = [];
  for (let at = t0 - 2 * DAY; at < t0; at += 30 * 60000) {
    let v = 0;
    for (const l of cs) {
      const perDay = (l.rate ?? 0) * l.size!, cap = l.capacity!;
      const weekStart = l.resetsAt!.getTime() - 7 * DAY;
      const afterReset = Math.min(cap, l.left! + (perDay * (t0 - weekStart)) / DAY);   // where this week began, at this rate
      const beforeReset = Math.min(cap - perDay * 7, afterReset);   // where the week before ended: never above what a reset leaves
      v += at >= weekStart
        ? Math.min(cap, l.left! + (perDay * (t0 - at)) / DAY)
        : Math.min(cap, beforeReset + (perDay * (weekStart - at)) / DAY);
    }
    out.push({ at, v });
  }
  out.push({ at: t0, v: leftNow });
  return out;
}

// ── The card's value (CapacityCardBuilder) ───────────────────────────────────────────────────────────────────────────
export type Row = { id: AccountId; name: string; plan: string; level: number | null; adds: string; line: Run[]; tag: string | null; money: Run[]; dim: boolean };
export type Tick = { at: number; kind: "back" | "full"; name: string; amount: string };
export type Chart = {
  from: number; to: number; now: number; past: Pt[]; future: Pt[]; ceiling: Pt[]; ticks: Tick[];
  days: { at: number; text: string }[];
  /** The payments inside the window: a tick on the axis each, with its label under the day names (price null: none told). */
  renewals: { at: number; name: string; price: number | null }[];
  /** With no payment in the window: the next billed one beyond it, at the row's right edge ("Lab renews 21 Dec · $100 ›"); the payments that fall on its day. */
  next: { at: number; day: string; payments: { name: string; price: number | null }[] } | null;
  unitLabel: string; ceilingLabel: string; summary: string;
};
export type Card = {
  note: string; total: string | null; totalWords: string[]; chart: Chart | null; needs: Run[]; notes: Run[][];
  rows: Row[]; rowsHint: string; caption: string; unit: string;
  /** Every account's "capacity" switch in Billing is off: the card says so, and still has the month's money line. */
  allOff: boolean;
  panel: { total: string | null; next: string | null; second: string | null; caution: boolean; spoken: string };
  spoken: string;
  /** The numbers every form of the card is made from (the launcher's block, the widget, the menu bar item): worked out once, here. */
  facts: Facts;
};

// ── The numbers behind every form ────────────────────────────────────────────────────────────────────────────────────
/** What the card, the launcher's block, the widget and the menu bar item all say, worked out once from the profiles' lines (the
 *  app works them out once per moment too: Capacity.Model). The forms only choose and word what is here; none adds a number up. */
export type Facts = {
  now: number; unit: string;
  counted: number; accounts: number; full: number; missing: number;
  /** What is left now, and what there'd be with every counted account full, in percent of the compared plan's week. */
  left: number; ceil: number;
  stale: boolean; oldest: number | null;
  pace: Pace | null; timeline: Timeline;
  /** The resets in the next 7 days that bring something back (a full account's brings nothing), in time order. */
  resets: Event[];
  /** One cell for each counted account's week: what is left of its own, and whether its plan is the compared one (wide). */
  cells: { level: number; wide: boolean }[];
  /** The accounts the total leaves out, with why (the card's list says the same). */
  notCounted: { name: string; reason: string }[];
  /** This month: the plans still paid and the credits spent (the card's and Billing's December). */
  spend: { plans: number; credits: number; total: number };
  /** The payments still to come (not only the next 7 days'), in time order. Each is an estimate in the demo, as Billing says. */
  renewals: { at: number; name: string; price: number | null }[];
};

/** What the plans still paid cost a month, list prices included (a plan of no known size and a seat of an organisation add nothing). */
const plansSum = (ls: Line[]) => ls.reduce((s, l) => s + (l.price ?? 0), 0);
/** "December $120 plans + $4.20 credits": the month, as Settings ▸ General ▸ Billing says it (data/billing.ts). */
const monthOf = (now: Date, ls: Line[]) => {
  const sum = sumWords(plansSum(ls), ls.reduce((s, l) => s + l.credits, 0), "credits");
  return sum ? MONTH[now.getMonth()] + " " + sum : null;
};

export function facts(ls: Line[], now: Date, c: Compared): Facts {
  const unit = comparedTitle(c);
  const counted = ls.filter((l) => l.counted);
  const pc = pace(ls), tl = timeline(ls, pc, now);
  const plans = plansSum(ls), credits = ls.reduce((s, l) => s + l.credits, 0);
  return {
    now: now.getTime(), unit,
    counted: counted.length, accounts: ls.length, full: counted.filter((l) => l.isFull).length, missing: ls.length - counted.length,
    left: counted.reduce((s, l) => s + l.left!, 0), ceil: counted.reduce((s, l) => s + l.capacity!, 0),
    stale: counted.some((l) => l.stale), oldest: counted.length ? Math.max(...counted.map((l) => l.readMin)) : null,
    pace: pc, timeline: tl,
    resets: tl.events.filter((e) => e.kind === "reset" && e.change > 0),
    cells: counted.map((l) => ({ level: (100 - l.used!) / 100, wide: l.size! >= 1 })),
    notCounted: ls.filter((l) => !l.counted).map((l) => ({ name: l.name, reason: row(l, now, unit).line.map((r) => r.t).join("") })),
    spend: { plans, credits, total: plans + credits },
    renewals: ls.filter((l) => l.renewAt && !l.cancelled && l.renewAt.getTime() > now.getTime()).map((l) => ({ at: l.renewAt!.getTime(), name: l.name, price: l.price })).sort((a, b) => a.at - b.at),
  };
}

/** "3 of 5 full", "all 2 full", "1 account · full", then "· 1 not counted" (CapacityWidgetFrame.fullWords). */
export function fullWords(f: Facts) {
  const allFull = f.counted > 0 && f.full === f.counted;
  const s = f.counted === 1 ? "1 account" + (allFull ? " · full" : "") : allFull ? `all ${f.counted} full` : `${f.full} of ${f.counted} full`;
  return s + (f.missing > 0 ? ` · ${f.missing} not counted` : "");
}

/** What you use a week and whether it covers it, as the card says it (CapacityCardBuilder), without the month: the launcher's block and the
 *  widget say the same with `short`: "covered" for the card's "covered to every reset". */
export function needsRuns(f: Facts, o: { from?: boolean; short?: boolean } = {}): Run[] {
  const pc = f.pace, cover = f.timeline.cover, out: Run[] = [];
  if (pc) {
    out.push({ t: "You use " }, { t: percent(pc.perWeek), k: "strong" }, { t: " a week" });
    if (o.from !== false && pc.accounts < pc.of) out.push({ t: ` (from ${pc.accounts} of ${pc.of} accounts)`, k: "muted" });
  } else out.push({ t: "Pace not known yet" + (o.short ? "" : ": it needs about 3 days of readings"), k: "muted" });
  if (cover.kind === "covered") out.push({ t: " · " }, { t: o.short ? "covered" : f.timeline.nextBack ? "covered to every reset" : "covered for 7 days", k: "good" });
  else if (cover.kind === "short") out.push({ t: " · " }, { t: cover.from - f.now <= 60000 ? "nothing left now" : "runs out " + moment(new Date(cover.from)), k: "caution" });
  return out;
}

/** The card for the demo's profiles as they are now. `null`: there are no profiles. */
export function build(now: Date, c: Compared, who?: Who): Card | null {
  const ls = lines(now, c, who);
  if (!ls.length) return null;
  const f = facts(ls, now, c);
  const unit = f.unit;
  const counted = ls.filter((l) => l.counted);
  const left = f.left, ceil = f.ceil, full = f.full, missing = f.missing;
  const anyStale = f.stale;
  const oldest = f.oldest;
  const accountsWords = ls.length === 1 ? "1 account" : `${ls.length} accounts`;
  const readNote = oldest == null ? "no reading yet" : (anyStale ? "oldest read " : "read ") + ago(oldest);
  const caption = `Each bar is the account's own week; the number beside it is what it adds, against ${unit}. A full week of each plan: ${planSizesLine(c)}.`;
  const hint = `what each adds, against ${unit}`;
  const rows = ls.map((l) => row(l, now, unit));
  const allOff = ls.every((l) => l.switchedOff);
  const hardly = { note: accountsWords, rows, rowsHint: hint, caption, unit, allOff, facts: f };
  if (!counted.length) {
    // the month's money is not Capacity's to switch off: every account off still shows it (the plans still paid and the credits)
    const monthOnly = allOff ? monthOf(now, ls) : null;
    return { ...hardly, note: allOff ? accountsWords : `${accountsWords} · ${readNote}`, total: null, totalWords: [], chart: null, needs: monthOnly ? [{ t: monthOnly }] : [], notes: [], panel: { total: null, next: null, second: null, caution: false, spoken: "Capacity: nothing to add up." }, spoken: "Nothing to add up yet." };
  }
  const total = percent(left), allFull = full === counted.length;
  const words = [`of ${weekOf(unit)} left` + (counted.length === 1 ? " · 1 account" + (allFull ? " · full" : "") : allFull ? ` · all ${counted.length} full` : ` · ${full} of ${counted.length} full`) + (missing > 0 ? ` · ${missing} not counted` : "")];
  words.push(allFull ? (missing > 0 ? `nothing used in the counted ${counted.length === 1 ? "account" : "accounts"}` : "nothing used yet this week") : `of ${percent(ceil)} when ${counted.length === 1 ? "it is" : "all are"} full`);

  const tl = f.timeline;
  const needs = needsRuns(f);
  // the month, as Settings ▸ General ▸ Billing says it (data/billing.ts): the plans still paid, and the credits spent
  const month = monthOf(now, ls);
  if (month) needs.push({ t: " · " }, { t: month });
  const notes: Run[][] = [];
  if (missing > 0) notes.push([{ t: `${missing} of ${ls.length} accounts ${missing === 1 ? "isn't" : "aren't"} counted: the list says why.`, k: "muted" }]);
  if (anyStale) notes.push([{ t: `Some numbers are old: the oldest was read ${ago(oldest!)}. They still count.`, k: "caution" }]);

  const chart = buildChart(ls, tl, unit, total, ceil, now);
  const nextWords = tl.nextBack ? `${change(tl.nextBack.change)} ${moment(new Date(tl.nextBack.at))}` : null;
  const second = anyStale ? "read " + ago(oldest!) : counted.length > 1 ? `${full} of ${counted.length} full` : null;
  const cover = tl.cover.kind === "covered" ? " Your pace is covered." : tl.cover.kind === "short" ? ` At your pace it runs out ${moment(new Date(tl.cover.from))}.` : "";
  const spoken = ([total + " " + words[0]].concat(words.slice(1))).map((s) => s.replace(/ · /g, ", ")).join(". ") + "." + cover;
  const panelSpoken = `Capacity: ${total} of ${weekOf(unit)} left${second ? ", " + second : ""}.` + (nextWords ? ` Next to bring capacity back: ${nextWords}.` : "");
  return { ...hardly, note: `${accountsWords} · ${readNote}`, total, totalWords: words, chart, needs, notes, panel: { total, next: nextWords, second, caution: anyStale, spoken: panelSpoken }, spoken };
}

function row(l: Line, now: Date, unit: string): Row {
  const line: Run[] = [];
  let tag: string | null = null, money_: Run[] = [];
  if (!l.counted) {
    // why not, in the app's order (CapacityCard.row): your own switch first, then the size, then the reading (signed out says so, in the caution colour)
    if (l.switchedOff) line.push({ t: "Not counted: capacity switched off in Billing", k: "muted" });
    else if (l.size == null) line.push(l.noReading === "signedOut" ? { t: "Signed out", k: "caution" } : { t: l.noPlan ? "No plan on this account" : "Plan size not known", k: "muted" });
    else if (l.noPlan) line.push({ t: "No plan on this account", k: "muted" });
    else if (l.noReading === "signedOut") line.push({ t: "Signed out", k: "caution" });
    else if (l.noReading === "otherAccount") line.push({ t: "Its numbers were read for another account", k: "muted" });
    else line.push({ t: "No weekly reading yet", k: "muted" });
    // an ended plan carries only the "ended" tag (no date: the record no longer shows a plan, Payment.Kind.ended)
    if (l.noPlan) tag = "ended";
  } else {
    if (l.isFull) line.push({ t: "Full" });
    line.push({ t: (l.isFull ? " · resets " : "Resets ") + moment(l.resetsAt!) });
    if (l.stale) line.push({ t: (line.length ? " · read " : "Read ") + ago(l.readMin), k: "caution" });
  }
  // what it pays, counted or not: a seat of an organisation, or the renewal and its price
  if (!l.noPlan) {
    if (l.org) money_ = [{ t: "Paid by your organisation", k: "muted" }];
    else if (l.renewAt && l.cancelled) money_ = [{ t: "Ends " + dayWords(l.renewAt) }, { t: " est.", k: "muted" }];
    else if (l.renewAt) money_ = [{ t: "Renews " + dayWords(l.renewAt) }, { t: " est.", k: "muted" }, ...(l.price != null ? [{ t: " · " + money(l.price) }] : [])];
  }
  return {
    id: l.id, name: l.name, plan: l.plan, level: l.counted ? (100 - l.used!) / 100 : null,
    adds: l.counted ? percent(l.left!) : "–", line, tag, money: money_, dim: !l.counted,
  };
}

function buildChart(ls: Line[], tl: Timeline, unit: string, total: string, ceil: number, now: Date): Chart | null {
  if (tl.future.length < 1) return null;
  const ticks: Tick[] = tl.events.filter((e) => e.kind === "reset").map((e) => ({ at: e.at, kind: e.change > 0 ? "back" : "full", name: e.name, amount: e.change > 0 ? change(e.change) : "full" }));
  const renewals = tl.events.filter((e) => e.kind === "renewal").map((e) => ({ at: e.at, name: e.name, price: e.price }));
  // no payment in the window: the next billed one beyond it, with the others that fall on its day (a cancelled plan pays nothing)
  const later = ls.filter((l) => l.renewAt && !l.cancelled && l.renewAt.getTime() > tl.to).sort((a, b) => a.renewAt!.getTime() - b.renewAt!.getTime());
  const next = renewals.length || !later.length ? null : {
    at: later[0].renewAt!.getTime(), day: dayWords(later[0].renewAt!),
    payments: later.filter((l) => dayWords(l.renewAt!) === dayWords(later[0].renewAt!)).map((l) => ({ name: l.name, price: l.price })),
  };
  const from = tl.past[0]?.at ?? tl.from;
  const days: { at: number; text: string }[] = [];
  const d = new Date(from); d.setHours(24, 0, 0, 0);
  for (; days.length < 14 && d.getTime() < tl.to; d.setDate(d.getDate() + 1)) days.push({ at: d.getTime(), text: weekday(d) });
  const backs = ticks.filter((t) => t.kind === "back").length;
  const span = tl.past.length > 1 ? tl.from - tl.past[0].at : 0;
  const back = span >= 44 * 3600000 ? "last two days and the " : span >= 20 * 3600000 ? "last day and the " : "";
  const summary = `Capacity over the ${back}next 7 days: up to ${percent(ceil)} of ${weekOf(unit)} when every account is full. ` + (backs === 1 ? "1 reset brings capacity back." : `${backs} resets bring capacity back.`)
    + (renewals.length ? (renewals.length === 1 ? " 1 payment is due." : ` ${renewals.length} payments are due.`) : next ? ` The next payment is due ${next.day}.` : "");
  return { from, to: tl.to, now: tl.from, past: tl.past, future: tl.future, ceiling: tl.ceiling, ticks, days, renewals, next, unitLabel: `100% · 1 ${unit}`, ceilingLabel: `${percent(ceil)} all full`, summary };
}
