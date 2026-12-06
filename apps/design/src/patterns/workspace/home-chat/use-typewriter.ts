"use client";

import * as React from "react";

const typeDelay = 55;
const eraseDelay = 16;
const holdDelay = 2200;
const nextLineDelay = 420;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function useTypewriter(lines: string[], running: boolean) {
  const [position, setPosition] = React.useState({ line: 0, length: 0 });
  const [still, setStill] = React.useState(false);
  React.useEffect(() => {
    if (!running) return;
    if (prefersReducedMotion()) {
      setStill(true);
      return;
    }
    let line = 0;
    let length = 0;
    let typing = true;
    let timer = 0;
    const tick = () => {
      const target = lines[line] ?? "";
      length += typing ? 1 : -1;
      setPosition({ line, length });
      if (typing && length >= target.length) {
        typing = false;
        timer = window.setTimeout(tick, holdDelay);
      } else if (!typing && length <= 0) {
        typing = true;
        line = (line + 1) % lines.length;
        timer = window.setTimeout(tick, nextLineDelay);
      } else {
        timer = window.setTimeout(tick, typing ? typeDelay : eraseDelay);
      }
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
  }, [lines, running]);

  const full = lines[position.line] ?? "";
  const animating = running && !still;
  return { full, text: animating ? full.slice(0, position.length) : full, typing: animating };
}

function useWordStream(total: number, streaming: boolean) {
  const [shown, setShown] = React.useState(streaming ? 0 : total);
  React.useEffect(() => {
    if (!streaming) return;
    if (prefersReducedMotion()) {
      setShown(total);
      return;
    }
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= total) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [total, streaming]);
  return shown;
}

export { useTypewriter, useWordStream };
