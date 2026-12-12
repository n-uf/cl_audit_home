// A hidden address shows on a click, not when the pointer is on it (cl_audit after 26.12.0, cl_kit's BlurredAddress).
// With Show emails off an address is drawn as the blurred stand-in (data/emails.ts). Pointing at it only turns the pointer
// into a hand; a click shows the address, and the click goes no further: a row or a button around it keeps its action
// for a click beside the address. It is hidden again by a second click, when the pointer leaves it, when the window loses
// focus or the page is left, when Show emails is turned on, or on a click anywhere else (a touch screen has no leaving).
//
// Three kinds of element draw such an address (app.css has the rules):
//  - `.addr`: the dashboard card's account line, the Dock icon's details panel, New profile's "Signed in as" line;
//  - `.abox-title`: an account box's title in Settings. When it opens a menu, only the arrows beside it do: a click on
//    the address shows it (the app keeps the address outside the menu while it is hidden), a click on the ⌃⌄ opens the menu;
//  - `.abox-t > b`: the Switch page's boxes.
// Not these (as in the app): the well of a pop-up (New profile's account well: a click there opens the pop-up, so its address
// stays hidden), and the rows of the menu bar icon's menu, the card's Switch account menu and Settings' account menu, which
// still show the address while the pointer is on the row (data/emails.ts, addressRowHTML).

const TARGET = ".addr, .abox-title, .abox-t > b";
const SKIP = ".chev2, button.np-well, .menu";
const root = document.documentElement;
const hiding = () => root.classList.contains("hide-emails");
const shown = new Set<HTMLElement>();

function hide(el: HTMLElement) { el.classList.remove("revealed"); shown.delete(el); }
function hideAll() { shown.forEach(hide); }

// capturing, on the document: it runs before the click reaches a row or a key around the address, and stops there
document.addEventListener("click", (e) => {
  if (!hiding()) return;
  const t = e.target as Element | null;
  const el = t?.closest<HTMLElement>(TARGET);
  if (!el || t!.closest(SKIP)) return;
  if (e.detail === 0) return;   // from the keyboard (Enter on a title that opens a menu): the menu, as before
  e.preventDefault();
  e.stopPropagation();
  if (el.classList.contains("revealed")) { hide(el); return; }
  hideAll();
  el.classList.add("revealed");
  shown.add(el);
}, true);

// the pointer leaves it
document.addEventListener("pointerout", (e) => {
  const el = (e.target as Element | null)?.closest<HTMLElement>(".revealed");
  if (el && !el.contains(e.relatedTarget as Node | null)) hide(el);
}, true);
// a press anywhere else
document.addEventListener("pointerdown", (e) => {
  const keep = (e.target as Element | null)?.closest(".revealed");
  shown.forEach((el) => { if (el !== keep) hide(el); });
}, true);
// the window or the tab loses its focus, or the page is swapped
window.addEventListener("blur", hideAll);
document.addEventListener("visibilitychange", () => { if (document.hidden) hideAll(); });
document.addEventListener("astro:before-swap", hideAll);
// Show emails turned on: nothing is hidden any more, so nothing stays marked
new MutationObserver(() => { if (!hiding()) hideAll(); }).observe(root, { attributes: true, attributeFilter: ["class"] });
