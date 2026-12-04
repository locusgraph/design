type GroupPerson = { id: string; name: string; team?: string; initials?: string };

type GroupColor = { name: string; value: string };

type NewGroup = { name: string; members: GroupPerson[]; color: GroupColor };

type GroupStep = "closed" | "people" | "name" | "creating" | "created";

function tint(variable: string, amount: number) {
  return `color-mix(in oklch, var(${variable}) ${amount}%, var(--locus-surface))`;
}

const groupColors: GroupColor[] = [
  { name: "Sand", value: tint("--locus-warn", 22) },
  { name: "Sage", value: tint("--locus-good", 22) },
  { name: "Lilac", value: tint("--locus-memory", 26) },
  { name: "Sky", value: tint("--locus-interactive", 20) },
  { name: "Rose", value: tint("--locus-destructive", 16) },
  { name: "Stone", value: tint("--locus-foreground", 10) },
];

const stepTitles: Record<GroupStep, string> = {
  closed: "",
  people: "Add people",
  name: "Name the group",
  creating: "Creating group",
  created: "Group created",
};

function initialsOf(name: string, fallback?: string) {
  if (fallback) return fallback;
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function personColor(person: GroupPerson) {
  let hash = 0;
  for (const character of person.id) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return groupColors[hash % (groupColors.length - 1)].value;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const drawerEase = "cubic-bezier(0.32, 0.72, 0, 1)";

export {
  drawerEase,
  type GroupColor,
  type GroupPerson,
  type GroupStep,
  groupColors,
  initialsOf,
  type NewGroup,
  personColor,
  prefersReducedMotion,
  stepTitles,
};
