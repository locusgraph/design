function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const curveX = (t: number) =>
    ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const curveY = (t: number) =>
    ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  const slopeX = (t: number) =>
    3 * (1 - 3 * x2 + 3 * x1) * t * t + 2 * (3 * x2 - 6 * x1) * t + 3 * x1;
  return (progress: number) => {
    if (progress <= 0) return 0;
    if (progress >= 1) return 1;
    let t = progress;
    for (let step = 0; step < 6; step++) {
      const slope = slopeX(t);
      if (Math.abs(slope) < 1e-6) break;
      t -= (curveX(t) - progress) / slope;
    }
    let low = 0;
    let high = 1;
    t = Math.min(1, Math.max(0, t));
    for (let step = 0; step < 12 && Math.abs(curveX(t) - progress) > 1e-5; step++) {
      if (curveX(t) < progress) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return curveY(t);
  };
}

const easeLocusInOut = cubicBezier(0.77, 0, 0.175, 1);

const easeLocusOut = cubicBezier(0.23, 1, 0.32, 1);

export { cubicBezier, easeLocusInOut, easeLocusOut };
