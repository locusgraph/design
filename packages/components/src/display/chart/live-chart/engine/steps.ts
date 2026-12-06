import type { LiveCandle, LivePoint } from "../live-chart-types";
import { easeLocusInOut } from "../math/ease";
import { paddedRange, type ValueRange } from "../math/scale";
import { approach, settle } from "../math/series";
import type { EngineConfig, EngineState, LiveTrack, TrackMotion } from "./state";

const windowMs = 400;

function stepToward(
  state: EngineState,
  current: number,
  target: number,
  speed: number,
  ms: number
) {
  if (state.calm) return target;
  return settle(approach(current, target, speed, ms), target, 0.004);
}

function stepPause(state: EngineState, config: EngineConfig, ms: number) {
  const pause = state.pause;
  const clock = config.now ?? Date.now() / 1000;
  const elapsed = pause.lastClock === null ? 0 : Math.max(0, clock - pause.lastClock);
  pause.lastClock = clock;
  pause.progress = stepToward(state, pause.progress, config.paused ? 1 : 0, 0.12, ms);
  pause.debt += elapsed * pause.progress;
  if (!config.paused && pause.debt > 0) {
    pause.debt = approach(pause.debt, 0, pause.debt > 10 ? 0.2 : 0.08, ms);
    if (pause.debt < 0.01) pause.debt = 0;
  }
  pause.frozenCandles = config.paused ? (pause.frozenCandles ?? config.candles.slice()) : null;
  return clock - pause.debt;
}

function stepWindow(state: EngineState, config: EngineConfig, clockMs: number) {
  const motion = state.window;
  if (motion.to !== config.windowSeconds) {
    motion.from = motion.shown;
    motion.to = config.windowSeconds;
    motion.startedAt = clockMs;
  }
  if (state.calm || motion.startedAt === 0) {
    motion.shown = motion.to;
    return false;
  }
  const progress = Math.min(1, (clockMs - motion.startedAt) / windowMs);
  const eased = easeLocusInOut(progress);
  motion.shown = Math.exp(
    Math.log(motion.from) + (Math.log(motion.to) - Math.log(motion.from)) * eased
  );
  if (progress >= 1) motion.startedAt = 0;
  return motion.startedAt !== 0;
}

function trackMotionFor(state: EngineState, track: LiveTrack): TrackMotion {
  const known = state.tracks.get(track.id);
  if (known) return known;
  const created = { value: track.value, alpha: track.hidden ? 0 : 1, frozen: null };
  state.tracks.set(track.id, created);
  return created;
}

function trackPoints(track: LiveTrack, motion: TrackMotion, paused: boolean): LivePoint[] {
  if (!paused) {
    motion.frozen = null;
    return track.data;
  }
  motion.frozen ??= track.data.slice();
  return motion.frozen;
}

function stepTrack(state: EngineState, config: EngineConfig, track: LiveTrack, ms: number) {
  const motion = trackMotionFor(state, track);
  const points = trackPoints(track, motion, config.paused);
  const target = config.paused ? (points.at(-1)?.value ?? track.value) : track.value;
  const spread = state.range ? state.range.max - state.range.min || 1 : 1;
  const gap = Math.min(Math.abs(target - motion.value) / spread, 1);
  const speed = 0.08 + (1 - gap) * 0.12;
  const pausedMs = ms * (1 - state.pause.progress);
  motion.value = state.calm ? target : approach(motion.value, target, speed, pausedMs);
  if (Math.abs(motion.value - target) < spread * 0.001) motion.value = target;
  motion.alpha = stepToward(state, motion.alpha, track.hidden ? 0 : 1, 0.14, ms);
  return { track, motion, points };
}

function stepLiveCandle(state: EngineState, config: EngineConfig, ms: number) {
  const target = config.paused ? null : config.liveCandle;
  if (!target) return state.liveCandle;
  const shown = state.liveCandle;
  if (!shown || shown.time !== target.time || state.calm) {
    state.liveCandle = { ...target };
    return state.liveCandle;
  }
  const follow = (from: number, to: number) => approach(from, to, 0.25, ms);
  state.liveCandle = {
    time: target.time,
    open: target.open,
    high: Math.max(follow(shown.high, target.high), shown.close),
    low: Math.min(follow(shown.low, target.low), shown.close),
    close: follow(shown.close, target.close),
  };
  return state.liveCandle;
}

function stepRange(
  state: EngineState,
  config: EngineConfig,
  values: number[],
  candles: LiveCandle[],
  ms: number,
  height: number,
  moving: boolean
): ValueRange {
  const candleValues = candles.flatMap((candle) => [candle.high, candle.low]);
  const reference = config.referenceLine ? [config.referenceLine.value] : [];
  const target = paddedRange([...values, ...candleValues, ...reference], config.exaggerate);
  if (!target) return state.range ?? { min: 0, max: 1 };
  if (!state.range || state.calm || state.reveal < 0.01) {
    state.range = target;
    return target;
  }
  const speed = moving ? 0.3 : 0.15;
  const pixel = (state.range.max - state.range.min) / Math.max(height, 1) / 2;
  state.range = {
    min: settle(approach(state.range.min, target.min, speed, ms), target.min, pixel),
    max: settle(approach(state.range.max, target.max, speed, ms), target.max, pixel),
  };
  return state.range;
}

export { stepLiveCandle, stepPause, stepRange, stepToward, stepTrack, stepWindow };
