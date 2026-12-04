export type ShortcutCombo = { mod: boolean; shift: boolean; alt: boolean; key: string };

type Modifier = keyof Omit<ShortcutCombo, "key">;

const modifierSymbols: Record<string, Modifier> = {
  "⌘": "mod",
  "⌃": "mod",
  "⇧": "shift",
  "⌥": "alt",
};

const modifierWords: Record<string, Modifier> = {
  cmd: "mod",
  command: "mod",
  ctrl: "mod",
  control: "mod",
  meta: "mod",
  shift: "shift",
  alt: "alt",
  option: "alt",
  opt: "alt",
};

const keyNames: Record<string, string> = {
  esc: "escape",
  escape: "escape",
  "↵": "enter",
  "⏎": "enter",
  return: "enter",
  enter: "enter",
  tab: "tab",
  space: " ",
  "↑": "arrowup",
  "↓": "arrowdown",
  "←": "arrowleft",
  "→": "arrowright",
  "⌫": "backspace",
};

const longestShortcutLabel = 24;

export function parseShortcutLabel(label: string): ShortcutCombo | undefined {
  const combo: ShortcutCombo = { mod: false, shift: false, alt: false, key: "" };
  let rest = label.trim().toLowerCase();
  if (!rest || rest.length > longestShortcutLabel) return undefined;
  for (const [symbol, modifier] of Object.entries(modifierSymbols)) {
    if (rest.includes(symbol)) {
      combo[modifier] = true;
      rest = rest.replaceAll(symbol, " ");
    }
  }
  const keys: string[] = [];
  for (const part of rest.split(/[\s+]+/).filter(Boolean)) {
    const modifier = modifierWords[part];
    if (modifier) combo[modifier] = true;
    else keys.push(part);
  }
  const [key] = keys;
  if (keys.length !== 1 || !key) return undefined;
  combo.key = keyNames[key] ?? key;
  return combo;
}

export function comboMatchesEvent(combo: ShortcutCombo, event: KeyboardEvent) {
  const shiftMatches = !combo.shift || event.shiftKey;
  return (
    combo.key === event.key.toLowerCase() &&
    combo.mod === (event.metaKey || event.ctrlKey) &&
    combo.alt === event.altKey &&
    shiftMatches
  );
}
