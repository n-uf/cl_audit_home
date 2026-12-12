// The states a dashboard card shows no numbers in. The rule behind them: the account in use is the Claude app's, and
// the card reads usage only through Claude Code in Terminal on the profile's one folder, so it shows numbers only when
// that is signed in to the same account. In every other state the usage slot says why, in a bold one-line heading about
// Terminal's sign-in and one sentence saying what to do, and the keys row changes to match. Red: the sign-in is on the
// wrong account or gone. Amber: the sign-in is fine but can't be read yet, or a switch is under way.
// Sample data only; every address is written in full, so Show emails off can hide it (data/emails.ts).
import { accounts, clockAgo, noPlanLimitsLine, type AccountId, type NoReading } from "./demo";
import { emailsHTML } from "./emails";
import { usualKeys, type KeysSpec } from "./cardKeys";

type Acc = (typeof accounts)[number];
// (Not here: the split by hand, which keeps its numbers since the two-names sketch: data/split.ts and the row's Split key.
// Gone: "Another profile's account" and its signed-out twin; since cl_audit 8b67a4e an account may be in use in several
// profiles, so there is no clash, only Settings' amber shared note.)
// (26.12.0: the demo row also has states WITH numbers, which change the profile's own figures (`figures`, demo.ts
// setFigures) on its card, its menu bar menu and its Dock panels: Credits on, Week full.)
export type CardStateKey = "out" | "expired" | "mismatch" | "denied" | "unreadable" | "switching" | "held" | "credits" | "creditsfull" | "weekfull" | "old" | "problem" | "jump" | "ended";
export type CardState = {
  /** The profile whose card (and menu bar icon and menu) the state changes; the demo's own profile if not named. */
  profile?: AccountId;
  /** A state with figures that also says something in the limits' place: its heading and sentence fill the usage slot, the
   *  card keeps its keys. */
  notice?: boolean;
  /** A state with numbers: the profile's figures as it has them (its own otherwise). The card keeps its numbers, keys
   *  and plan badge as those figures make them; heading, sentence and keys are not used. */
  figures?: Partial<Acc>;
  /** Why the profile has no weekly reading in this state, for the Capacity card (demo.ts NoReading): it is not counted there. */
  noReading?: NoReading;
  label: string;                 // the demo row's key
  tone: "red" | "amber" | "muted" | "";   // the plan badge takes it ("": its usual colour; "muted": a plain grey line, the badge as it is)
  out?: boolean;                 // signed out or expired: the account line gets a red lamp and a red address
  lampOff?: boolean;             // the sign-in can't be read, or is on another account: the green lamp goes off
                                 // (26.11.41, ProfileDisplay.lamp)
  heading: (a: Acc) => string;
  sentence: (a: Acc) => string;
  keys: KeysSpec;
  /** No notice: the limits keep their place with no numbers ("–"), the plan badge "–" over "reading…", and this one
   *  muted line under the account line (the card's row.line, Launcher.swift; ResolvedAccount.line) */
  line?: string;
  /** A state with numbers that has a line too: amber, with a lamp, under the account line (the card's row.line, with the
   *  numbers kept): "Numbers from 14:02 · the usage service is busy, next try in 2 min". */
  note?: (a: Acc) => string;
  /** The site's own plain sentence under the demo row while this state is shown (not the app's; the card keeps the app's line). */
  demoNote?: (a: Acc) => string;
  /** The state is Claude's status page reporting a problem (ClaudeStatus): not this profile's figures but every card's and every
   *  menu bar icon's dot, with one line; the figures stay as built. */
  claudeProblem?: boolean;
};

/** The demo's profile whose card the "Demo: other states" row changes. */
export const demoProfile = "home";

const ENDED_DAY = "11 Dec";   // the day the sample account's plan ended, as the app says a short date (NoPlanWords.day)
const OTHER = "other@example.com";   // an account the profile doesn't use: the one a switch is moving to
const signInAs = (a: Acc) => `Sign in as ${a.email} to read ${a.name}'s usage.`;   // words: SEO

// ⋯ holds Show window and Terminal (then Refresh now and Profile settings…) while Sign in… leads the row
const signedOutKeys: KeysSpec = { lead: "signin", keys: [], more: ["show", "terminal"], terminalNote: "asks to sign in first" };   // words: SEO

export const cardStates: Record<CardStateKey, CardState> = {
  out: {
    label: "Signed out",   // words: SEO
    tone: "red",
    noReading: "signedOut",   // (StatusRecord.current drops every number of a signed-out record)
    out: true,
    heading: () => "Terminal is signed out",   // words: SEO
    sentence: signInAs,
    keys: signedOutKeys,
  },
  expired: {
    label: "Expired",   // words: SEO
    tone: "red",
    noReading: "signedOut",   // (an expired sign-in shows no numbers at all: StatusRecord.current)
    out: true,
    heading: () => "Terminal's sign-in has expired",   // words: SEO
    sentence: signInAs,
    keys: signedOutKeys,
  },
  mismatch: {
    label: "Different account",   // words: SEO
    tone: "red",
    noReading: "otherAccount",   // (the numbers were read for the account the sign-in is on, not the folder's: Capacity.line)
    lampOff: true,
    heading: () => "Terminal is signed in to another account",   // words: SEO
    sentence: signInAs,
    // the demo shows it on home, which has a window: Sign in…, Show window, and Terminal in ⋯ (a usage-only profile has
    // neither, and its ⋯ hides both); no note on Terminal, since the account it is signed in to isn't one the profile knows
    keys: { lead: "signin", keys: ["show"], more: ["terminal"] },
  },
  denied: {
    label: "Keychain denied",   // words: SEO
    tone: "amber",
    noReading: "none",   // (the card's notice shows only while there are no numbers: CardParts, `.unreadable where d.usage == nil`)
    lampOff: true,
    heading: () => "Can't read Terminal's sign-in yet",   // words: SEO
    sentence: () => "The Keychain didn't hand it over: unlock it, then Refresh now.",   // words: SEO
    keys: { lead: "refresh", keys: ["show"], more: ["terminal"] },
  },
  unreadable: {
    label: "Unreadable",   // words: SEO
    tone: "amber",
    noReading: "none",   // (as Keychain denied)
    lampOff: true,
    heading: () => "Can't read Terminal's sign-in",   // words: SEO
    sentence: () => "Claude Code saved it in a form cl_audit doesn't know.",   // words: SEO
    keys: { lead: "refresh", keys: ["show"], more: ["terminal"] },
  },
  switching: {
    label: "One step left",   // words: SEO
    tone: "amber",
    heading: () => `Switching to ${OTHER}: one step left`,   // words: SEO
    sentence: () => `Sign the Claude app in to ${OTHER} to finish.`,   // words: SEO
    keys: usualKeys,   // no Sign in: cl_audit can't sign the app in
  },
  // 26.11.89 (cl_kit's one account rule): the numbers are Terminal's account's, but its seat isn't known yet (a running
  // claude names its organisation by name, the reading by id alone), so they are held back until a read brings the name;
  // never shown as another account's. No notice and no key of its own: the lamp stays lit, the line says it
  held: {
    label: "Held back",   // (the demo row's key: a label of the site's, after the app's line)
    tone: "",
    noReading: "none",   // (a held reading is not in the record: ReaderMachine `held`, no usage until the account is confirmed)
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    line: "Numbers held back. Terminal's account isn't fully known yet.",   // words: SEO (v26.11.89, AccountResolver.seatUnknownWords)
  },
  // 26.12.0 (Credits.bar): usage credits on with a spending cap, $6.40 of $10 spent this month: the Credits bar, third
  // under the 5-hour and the week, filled to 64% in green ("this month" under it), and its row in the menu bar menu. Not
  // being spent (no limit is full), so no "Using usage credits" line
  credits: {
    label: "Credits on",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: { creditsOn: { enabled: true, used: 6.4, cap: 10, currency: "USD" } },
  },
  // After 26.12.0 (Credits.row): the 5-hour limit full and usage credits paying, 148 of 164 dollars spent: the Credits row is
  // "in use · $16 left", amber lamp, the amount and the last segments red, and the full box ends with "on credits"
  creditsfull: {
    label: "Credits in use",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: { five: 100, fiveWhen: "in 1h 42m", fiveLeftMin: 102, creditsOn: { enabled: true, used: 148, cap: 164, currency: "USD" } },
  },
  // After 26.12.0 (OldNumbers): three reads missed and more than 30 minutes since the last: the card says how old ("43 min old",
  // amber) and why under the account, the bars are hatched and the percents dimmed, no time gone or pace is drawn, and the menu
  // bar icon shows a warning triangle with the age
  old: {
    label: "Old numbers",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: { oldMin: 43 },
    // the site's words for it (SEO plan C3): the searched phrase "rate limited" beside the app's "the usage service is busy"
    demoNote: () => `Anthropic's usage service is busy (rate limited), so these numbers are from ${clockAgo(43)}.`,
    // (its amber line, NumbersLine, goes under the bars: data/panelView.ts numlineHTML)
  },
  // After 26.12.0 (ClaudeStatus): Claude's status page reports an open incident: a small amber dot after each profile's name on
  // its card and at the top right of its menu bar icon, with one line saying what it is; a click opens status.claude.com.
  // Every profile shows it, as the app reads the page once for all of them
  problem: {
    label: "Claude problem",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: {},
    claudeProblem: true,
  },
  // After 26.12.0 (LimitJump): the week rose 15 points in the last hours: one line under the limits says how much, since when and
  // what likely used it ("+15 points since 16:29 · atlas · 3 sessions · Opus 5.5 ›"); a click ranks the likely drivers
  jump: {
    label: "Week jumped",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: { jump: true },
  },
  // 26.12.0 (WeekReset.swift): the week full, back in a day, on a folder where Claude Code offers week resets: the card's
  // full box with the green USE RESET key above Switch account, the Dock panel's Use reset key, and the menu bar menu's
  // "Use a week reset…" after the week line. (Claude Code offers them only once Claude turns the feature on for the
  // account, so for most accounts none of this shows yet: the key's note says so.) The Dock icon's picture stays the
  // built one (the demo has no week-full picture for home)
  weekfull: {
    label: "Week full",   // (the demo row's key: a label of the site's)
    tone: "",
    heading: () => "",
    sentence: () => "",
    keys: usualKeys,
    figures: { week: 100, weekWhen: "in 1 day", weekLeftMin: 1440 + 380, weekResets: true },
    // (the Capacity card's "full" is the other way round: an account is "full" there while nothing of its week is used)
    demoNote: () => "The week is used up here. In the Capacity card, “full” means the opposite: an account whose week has nothing used yet.",
  },
  // After 26.12.0 (NoPlanWords): the profile's account has no Claude plan any more (a free organisation, the subscription
  // cancelled), here side's on 11 Dec. Nothing is read for it, so no surface pretends to wait: the card's badge reads NO PLAN
  // over SINCE 11 DEC and one muted line takes the limits' place; the card's icon tile and the menu bar icon say "SIDE ended";
  // its menu says "Plan ended · …" and "No plan to read" under the account (the demo draws no Dock on this page, so none of
  // the Dock's panels or menu)
  ended: {
    label: "Plan ended",   // (the demo row's key: a label of the site's)
    profile: "side",
    tone: "muted",
    notice: true,
    heading: () => "",
    sentence: (a) => noPlanLimitsLine(a.endedSince ?? ENDED_DAY),
    keys: usualKeys,
    figures: { endedSince: ENDED_DAY },
    // the site's words for it: what the state shows, in the visitor's reach
    demoNote: (a) => `The ${a.name} profile's Claude plan ended on ${ENDED_DAY}, so cl_audit stops reading its usage and says so instead of “Usage service busy”.`,
  },
};

/** The demo row's keys, in the table's order. */
export const cardStateKeys = Object.keys(cardStates) as CardStateKey[];

/** The profile a state changes: its own, or the demo's. */
export const stateProfile = (k: CardStateKey): AccountId => cardStates[k].profile ?? demoProfile;

/** The usage slot's content: the heading, then the sentence (a state with no heading has the sentence alone). */
export const stateSlotHTML = (a: Acc, s: CardState) => {
  const h = s.heading(a);
  return `<p class="redline">${h ? `<b>${emailsHTML(h)}</b>` : ""}<span>${emailsHTML(s.sentence(a))}</span></p>`;
};
