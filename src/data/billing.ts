// What the demo's three profiles pay: one place for the Dashboard's Capacity card (data/capacity.ts) and Settings ▸ General ▸
// Billing (components/SettingsPage.astro, pages/settings.astro), so both say the same December. Sample data: home is on Max,
// work is a Team seat paid by its organisation, side is on Pro, as the dashboard's cards say (data/demo.ts). The renewal days
// are counted from today, as an estimate from the subscription's start (the app marks them est.).
import type { AccountId } from "./demo";

export type Bill = { price: number | null; renewInDays: number | null; org: boolean };
export const BILLING: Record<AccountId, Bill> = {
  home: { price: 100, renewInDays: 11, org: false },   // Max
  work: { price: null, renewInDays: null, org: true },   // Team seat
  side: { price: 20, renewInDays: 4, org: false },   // Pro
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
export function monthLine(now: Date, ids: AccountId[], credits: number) {
  const sum = monthSum(ids, credits, "credits");
  return sum ? MONTH[now.getMonth()] + " " + sum : null;
}
/** What the plans of these profiles cost a month: the one sum every surface that names the month uses (the card, the launcher's
 *  block, the widget, Billing). */
export const plansOf = (ids: AccountId[]) => ids.reduce((s, id) => s + (BILLING[id].price ?? 0), 0);
/** The month's sum, "$120 plans + $4.20 credits": the Capacity card says "credits" and Billing's total "extra credits" (the app's words). */
export function monthSum(ids: AccountId[], credits: number, word: "credits" | "extra credits") {
  const plans = plansOf(ids);
  let m = "";
  if (plans > 0) m += money(plans) + " plans";
  if (credits > 0) m += (plans > 0 ? " + " : "") + money(credits) + " " + word;
  return m || null;
}
