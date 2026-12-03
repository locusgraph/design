"use client";

import { useCallback } from "react";

function triggerFor(content: HTMLElement) {
  if (!content.id) return null;
  return document.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(content.id)}"]`);
}

function morphFrom(content: HTMLElement, trigger: HTMLElement) {
  const box = content.getBoundingClientRect();
  const start = trigger.getBoundingClientRect();
  const radius = Math.min(
    Number.parseFloat(getComputedStyle(trigger).borderTopLeftRadius) || 0,
    start.height / 2
  );
  const top = start.top - box.top;
  const right = box.right - start.right;
  const bottom = box.bottom - start.bottom;
  const left = start.left - box.left;
  return `inset(${top}px ${right}px ${bottom}px ${left}px round ${radius}px)`;
}

function measureMorph(content: HTMLElement) {
  const trigger = triggerFor(content);
  if (!trigger) return;
  content.style.setProperty("--locus-morph-radius", getComputedStyle(content).borderTopLeftRadius);
  content.style.setProperty("--locus-morph-from", morphFrom(content, trigger));
}

function useTriggerMorph() {
  return useCallback((content: HTMLDivElement | null) => {
    if (!content) return;
    queueMicrotask(() => measureMorph(content));
    const frame = requestAnimationFrame(() => measureMorph(content));
    return () => cancelAnimationFrame(frame);
  }, []);
}

export { useTriggerMorph };
