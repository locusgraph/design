type TreemapRect = { x: number; y: number; width: number; height: number };

const seriesColors = [
  "var(--locus-s1)",
  "var(--locus-s3)",
  "var(--locus-s5)",
  "var(--locus-s7)",
  "var(--locus-s2)",
  "var(--locus-s4)",
  "var(--locus-s6)",
  "var(--locus-s8)",
];

function worstRatio(row: number[], length: number) {
  const sum = row.reduce((total, area) => total + area, 0);
  const largest = Math.max(...row);
  const smallest = Math.min(...row);
  const sumSquared = sum * sum;
  const lengthSquared = length * length;
  return Math.max((lengthSquared * largest) / sumSquared, sumSquared / (lengthSquared * smallest));
}

function placeRow(row: number[], space: TreemapRect, placed: TreemapRect[]): TreemapRect {
  const sum = row.reduce((total, area) => total + area, 0);
  if (space.width >= space.height) {
    const width = sum / space.height;
    let y = space.y;
    for (const area of row) {
      placed.push({ x: space.x, y, width, height: area / width });
      y += area / width;
    }
    return { x: space.x + width, y: space.y, width: space.width - width, height: space.height };
  }
  const height = sum / space.width;
  let x = space.x;
  for (const area of row) {
    placed.push({ x, y: space.y, width: area / height, height });
    x += area / height;
  }
  return { x: space.x, y: space.y + height, width: space.width, height: space.height - height };
}

function squarify(values: number[], width: number, height: number): TreemapRect[] {
  const total = values.reduce((sum, value) => sum + value, 0);
  if (total <= 0 || width <= 0 || height <= 0) return [];
  const areas = values.map((value) => (value / total) * width * height);
  const placed: TreemapRect[] = [];
  let space: TreemapRect = { x: 0, y: 0, width, height };
  let row: number[] = [];
  let index = 0;
  while (index < areas.length) {
    const area = areas[index] ?? 0;
    const length = Math.min(space.width, space.height);
    if (row.length === 0 || worstRatio([...row, area], length) <= worstRatio(row, length)) {
      row.push(area);
      index += 1;
    } else {
      space = placeRow(row, space, placed);
      row = [];
    }
  }
  if (row.length > 0) placeRow(row, space, placed);
  return placed;
}

function seedOf(text: string) {
  let hash = 2166136261;
  for (const character of text) {
    hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), 16777619);
  }
  return hash >>> 0;
}

export { seedOf, seriesColors, squarify, type TreemapRect };
