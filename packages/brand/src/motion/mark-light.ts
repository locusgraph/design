import { ACROSS, COUNT, SLOT, TAU } from "./geometry/mark-formations";

function glow(distance: number, width: number) {
  return Math.exp(-((distance / width) ** 2));
}

function angleOf(index: number) {
  return ((SLOT[index] ?? 0) / COUNT) * TAU;
}

function idleSweep(index: number, elapsed: number) {
  const firstSweep = 1200;
  const cycle = 6000;
  const sweep = 1700;
  if (elapsed < firstSweep) return 0;
  const phase = (elapsed - firstSweep) % cycle;
  if (phase > sweep) return 0;
  const band = -0.25 + (phase / sweep) * 1.5;
  return glow((ACROSS[index] ?? 0) - band, 0.16);
}

function beam(index: number, elapsed: number) {
  const behind = ((((elapsed / 1900) * TAU - angleOf(index)) % TAU) + TAU) % TAU;
  return Math.max(Math.exp(-behind * 1.4), glow(TAU - behind, 0.18));
}

export { beam, idleSweep };
