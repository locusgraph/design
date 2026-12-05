import { useEffect, useState } from "react";

const typeEvery = 42;
const eraseEvery = 16;
const holdFor = 1700;

function prefersReducedMotion() {
  return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

export function useTypewriter(lines: string[], running: boolean) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!running || prefersReducedMotion()) {
      setText("");
      return;
    }
    let line = 0;
    let shown = 0;
    let erasing = false;
    let timer = 0;
    const step = () => {
      const current = lines[line] ?? "";
      if (!erasing && shown < current.length) {
        shown += 1;
        setText(current.slice(0, shown));
        timer = window.setTimeout(step, typeEvery);
        return;
      }
      if (!erasing) {
        erasing = true;
        timer = window.setTimeout(step, holdFor);
        return;
      }
      if (shown > 0) {
        shown -= 1;
        setText(current.slice(0, shown));
        timer = window.setTimeout(step, eraseEvery);
        return;
      }
      erasing = false;
      line = (line + 1) % lines.length;
      timer = window.setTimeout(step, 260);
    };
    timer = window.setTimeout(step, 600);
    return () => clearTimeout(timer);
  }, [lines, running]);
  return text;
}
