import { comboMatchesEvent, parseShortcutLabel } from "./shortcut-label";

const modifierKeys = new Set(["Meta", "Control", "Shift", "Alt", "CapsLock"]);
const pressedMs = 140;
const releaseTimers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
const shortcutLabelSelector =
  '[data-slot="kbd"]:not([data-slot="kbd-group"] *), [data-slot$="-shortcut"], .morph-search-hint';

function pressKeyCap(element: Element) {
  element.setAttribute("data-pressed", "");
  clearTimeout(releaseTimers.get(element));
  releaseTimers.set(
    element,
    setTimeout(() => element.removeAttribute("data-pressed"), pressedMs)
  );
}

function isVisible(element: Element) {
  return element.getClientRects().length > 0;
}

function flashMatchingKeyCaps(event: KeyboardEvent) {
  if (modifierKeys.has(event.key) || event.repeat) return;
  const labels = [
    ...document.querySelectorAll('[data-slot="kbd-group"]'),
    ...document.querySelectorAll(shortcutLabelSelector),
  ];
  for (const element of labels) {
    if (!isVisible(element)) continue;
    const combo = parseShortcutLabel(element.textContent ?? "");
    if (combo && comboMatchesEvent(combo, event)) pressKeyCap(element);
  }
}

let listening = false;

export function installShortcutFlash() {
  if (listening) return;
  listening = true;
  window.addEventListener("keydown", flashMatchingKeyCaps, { capture: true });
}
