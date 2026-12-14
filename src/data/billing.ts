// What the demo's three profiles pay: one place for the Dashboard's Capacity card (data/capacity.ts) and Settings ▸ General ▸
// Billing (components/SettingsPage.astro, pages/settings.astro), so both say the same December. Sample data: home is on Max,
// work is a Team seat paid by its organisation, side is on Pro, as the dashboard's cards say (data/demo.ts). The renewal days
// are counted from today, as an estimate from the subscription's start (the app marks them est.).
//
// Prices (audit_ui BillingValues.swift): a row with no price typed uses its plan's list price, marked "list" beside the field; a typed
// price overrides it, and clearing the field brings the list price back. Nothing is stored for a list price. A plan of no known size has
// no list price, and a team seat is paid by its organisation.
import { accounts, type AccountId } from "./demo";

export type Bill = { renewInDays: number | null; org: boolean };
export const BILLING: Record<AccountId, Bill> = {
  home: { renewInDays: 11, org: false },   // Max
  work: { renewInDays: null, org: true },   // Team seat
  side: { renewInDays: 4, org: false },   // Pro
};

/** Claude's list prices a month, as of Nov 2026 (claude.com/pricing); a plan of another size has none. */
export const LIST_PRICE: Record<string, number> = { Ultra: 200, Max: 100, Pro: 20 };
export const listPrice = (plan: string): number | null => LIST_PRICE[plan] ?? null;
/** The price a row counts: the typed one, else the plan's list price (the plan the account has now). */
export const priceFor = (plan: string, typed?: number | null): number | null => typed ?? listPrice(plan);
/** What the visitor typed, by profile (Settings ▸ General ▸ Billing, kept in this browser); a profile with none uses its list price. */
export type Typed = Partial<Record<AccountId, number>>;
/** What a profile's plan costs a month now: typed, else list; null for a team seat (paid by its organisation). */
export const priceOf = (id: AccountId, typed?: Typed): number | null => {
  if (BILLING[id].org) return null;
  const a = accounts.find((x) => x.id === id);
  return a ? priceFor(a.plan, typed?.[id]) : null;
};

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "22 Dec". */
export const dayWords = (d: Date) => `${d.getDate()} ${MON[d.getMonth()]}`;
/** "$100", "$4.20". */
export const money = (v: number) => (Number.isInteger(v) ? `$${v}` : `$${v.toFixed(2)}`);
/** When a profile's plan renews, from today; null for an account with nothing to renew here. */
export const renewsAt = (id: AccountId, now: Date) => {
  const n = BILLING[id].renewInDays;
  return n == null ? null : new Date(now.getTime() + n * 86400000);
};
/** The month's line under the list: "December $120 plans + $4.20 credits" (the app's BillingWords). `credits`: what the profiles
 *  spent on usage credits this month. `ids`: the profiles that pay a plan now (one whose plan ended is left out). */
export function monthLine(now: Date, ids: AccountId[], credits: number, typed?: Typed) {
  const sum = monthSum(ids, credits, "credits", typed);
  return sum ? MONTH[now.getMonth()] + " " + sum : null;
}
/** What the plans of these profiles cost a month: the one sum every surface that names the month uses (the card, the launcher's
 *  block, the widget, Billing). List prices count; a plan with no price adds nothing. */
export const plansOf = (ids: AccountId[], typed?: Typed) => ids.reduce((s, id) => s + (priceOf(id, typed) ?? 0), 0);
/** The month's sum, "$120 plans + $4.20 credits": the Capacity card says "credits" and Billing's total "extra credits" (the app's words). */
export function monthSum(ids: AccountId[], credits: number, word: "credits" | "extra credits", typed?: Typed) {
  return sumWords(plansOf(ids, typed), credits, word);
}
export function sumWords(plans: number, credits: number, word: "credits" | "extra credits") {
  let m = "";
  if (plans > 0) m += money(plans) + " plans";
  if (credits > 0) m += (plans > 0 ? " + " : "") + money(credits) + " " + word;
  return m || null;
}
