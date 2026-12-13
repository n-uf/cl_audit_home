// A hidden address shows on a click, not when the pointer is on it (cl_audit after 26.12.0, cl_kit's BlurredAddress).
// With Show emails off an address is drawn as the blurred stand-in (data/emails.ts). Pointing at it only turns the pointer
// into a hand; a click shows the address, and the click goes no further: a row or a button around it keeps its action
// for a click beside the address. It is hidden again by a second click, when the pointer leaves it (not a finger: a touch
// screen has no leaving), when the window loses focus or the page is left, when Show emails is turned on, on a press anywhere
// else, and, for one opened from the keyboard, when the focus leaves it or Esc is pressed.
//
// Three kinds of element draw such an address (app.css has the rules):
//  - `.addr`: the dashboard card's account line, the Dock icon's details panel, New profile's "Signed in as" line;
//  - `.abox-title`: an account box's title in Settings. When it opens a menu, only the arrows beside it do: a click on
//    the address shows it (the app keeps the address outside the menu while it is hidden), a click on the ⌃⌄ opens the menu;
//  - `.abox-t > b`: the Switch page's boxes.
// Not these (as in the app): the well of a pop-up (New profile's account well: a click there opens the pop-up, so its address
// stays hidden), and the rows of the menu bar icon's menu, the card's Switch account menu and Settings' account menu, which
// still show the address while the pointer is on the row (data/emails.ts, addressRowHTML).
//
// From the keyboard: while an address is hidden, one that is not inside a control already (not in a button, a link, a menu
// row) is a key of its own: Tab reaches it, Enter or Space shows it, Enter, Space or Esc hides it. An account box's title is
// a button already (its Enter opens its menu, as before).

const TARGET = ".addr, .abox-title, .abox-t > b";
const SKIP = ".chev2, button.np-well, .menu";
/** What an address inside already has its own action or focus: no key of its own there. */
const CONTROL = 'button, a, input, select, textarea, [role="button"], [role="menuitem"], [role="menuitemradio"], [tabindex], .menu, .login-menu';
const root = document.documentElement;
const hiding = () => root.classList.contains("hide-emails");
const shown = new Set<HTMLElement>();

function hide(el: HTMLElement) { el.classList.remove("revealed"); shown.delete(el); }
function hideAll() { shown.forEach(hide); }
function show(el: HTMLElement) { hideAll(); el.classList.add("revealed"); shown.add(el); }

/** Runs `swap`, which draws again something inside `box`, and keeps shown the addresses in `box` that were shown, by their place in it:
 *  a menu that redraws each minute doesn't hide the address the visitor has just clicked. */
export function keepRevealed(box: HTMLElement, swap: () => void) {
  const list = () => [...box.querySelectorAll<HTMLElement>(TARGET)];
  const was = list().flatMap((el, i) => (el.classList.contains("revealed") ? [i] : []));
  was.forEach((i) => shown.delete(list()[i]));
  swap();
  const now = list();
  for (const i of was) if (now[i] && hiding()) { now[i].classList.add("revealed"); shown.add(now[i]); }
}

// capturing, on the document: it runs before the click reaches a row or a key around the address, and stops there
document.addEventListener("click", (e) => {
  if (!hiding()) return;
  const t = e.target as Element | null;
  const el = t?.closest<HTMLElement>(TARGET);
  if (!el || t!.closest(SKIP)) return;
  if (e.detail === 0) return;   // from the keyboard (Enter on a title that opens a menu): the menu, as before
  e.preventDefault();
  e.stopPropagation();
  if (el.classList.contains("revealed")) hide(el); else show(el);
}, true);

// the pointer leaves it (a finger doesn't: its pointerout comes with the lift, before the tap's click, so a second tap
// would find the address hidden already and show it again)
document.addEventListener("pointerout", (e) => {
  if ((e as PointerEvent).pointerType === "touch") return;
  const el = (e.target as Element | null)?.closest<HTMLElement>(".revealed");
  if (el && !el.contains(e.relatedTarget as Node | null)) hide(el);
}, true);
// a press anywhere else (a tap on the page behind too)
document.addEventListener("pointerdown", (e) => {
  const keep = (e.target as Element | null)?.closest(".revealed");
  shown.forEach((el) => { if (el !== keep) hide(el); });
}, true);
// the window or the tab loses its focus, or the page is swapped
window.addEventListener("blur", hideAll);
document.addEventListener("visibilitychange", () => { if (document.hidden) hideAll(); });
document.addEventListener("astro:before-swap", hideAll);

// ── the keyboard ───────────────────────────────────────────────────────────────────────────────────────────────────
const own = (el: HTMLElement) => el.dataset.rv === "1";
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && shown.size) { hideAll(); return; }
  if (e.key !== "Enter" && e.key !== " ") return;
  const el = (e.target as Element | null)?.closest<HTMLElement>("[data-rv]");
  if (!el || !own(el) || !hiding()) return;
  e.preventDefault();
  if (el.classList.contains("revealed")) hide(el); else show(el);
}, true);
// the focus leaves an address that the keyboard opened
document.addEventListener("focusout", (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>("[data-rv].revealed");
  if (el && !el.contains(e.relatedTarget as Node | null)) hide(el);
}, true);

/** Marks each address that is not in a control as a key (tabindex, role) while Show emails is off, and unmarks it when it is on. */
function sync() {
  const on = hiding();
  document.querySelectorAll<HTMLElement>(TARGET).forEach((el) => {
    const free = on && !el.matches("button, a, [role=\"button\"]") && !el.parentElement?.closest(CONTROL);
    if (free && !own(el) && !el.hasAttribute("tabindex")) {
      el.dataset.rv = "1"; el.setAttribute("tabindex", "0"); el.setAttribute("role", "button");
    } else if (!free && own(el)) {
      delete el.dataset.rv; el.removeAttribute("tabindex"); el.removeAttribute("role");
    }
  });
}
let queued = false;
const later = () => { if (queued) return; queued = true; queueMicrotask(() => { queued = false; sync(); }); };
// Show emails turned on: nothing is hidden any more, so nothing stays marked; and addresses drawn later (a card drawn again) are marked
new MutationObserver((list) => {
  if (!hiding()) hideAll();
  if (list.some((m) => m.type === "childList" || m.target === root)) later();
}).observe(document, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
later();
document.addEventListener("astro:page-load", later);
