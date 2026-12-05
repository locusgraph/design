type Ray = {
  x: number;
  y: number;
  base: number;
  angle: number;
  stretch: number;
  pull: number;
  tier: number;
  accent: boolean;
};

const cell = 18;
const rayLength = cell * 0.62;
const tierAlphas = [0.16, 0.32, 0.55, 0.85];
const topTier = tierAlphas.length - 1;

function hash(x: number, y: number) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43_758.5453;
  return value - Math.floor(value);
}

function blockNoise(column: number, row: number) {
  return hash(Math.floor(column / 3), Math.floor(row / 3));
}

function tierAt(column: number, row: number, reach: number) {
  const weight = blockNoise(column, row) * 0.85 + hash(row, column) * 0.15 - reach * 0.22;
  if (weight < 0.14) return -1;
  return Math.min(topTier, Math.floor(((weight - 0.14) / 0.7) * tierAlphas.length));
}

function buildRays(width: number, height: number, focusY: number): Ray[] {
  const rays: Ray[] = [];
  const focusX = width / 2;
  const columns = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const offset = Math.round(columns / 2) - 44;
  for (let column = 0; column < columns; column += 1) {
    for (let row = 0; row < rows; row += 1) {
      const x = column * cell + cell / 2;
      const y = row * cell + cell / 2;
      const reach = Math.hypot((x - focusX) / 1600, (y - focusY) / height) * 2;
      const tier = tierAt(column - offset, row, reach);
      if (tier < 0) continue;
      const base = Math.atan2(y - focusY, x - focusX);
      const accent = tier === topTier && blockNoise(column - offset + 41, row + 17) > 0.9;
      rays.push({ x, y, base, angle: base, stretch: 1, pull: 0, tier, accent });
    }
  }
  return rays;
}

function turnToward(from: number, to: number) {
  return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}

export { buildRays, type Ray, rayLength, tierAlphas, turnToward };
