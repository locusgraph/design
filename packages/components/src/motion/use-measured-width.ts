"use client";

import { useLayoutEffect, useRef, useState } from "react";

function useMeasuredWidth<Measured extends HTMLElement>() {
  const target = useRef<Measured>(null);
  const [width, setWidth] = useState<number>();
  useLayoutEffect(() => {
    const element = target.current;
    if (!element) return;
    const measure = () => setWidth(element.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [target, width === undefined ? "auto" : `${width}px`] as const;
}

export { useMeasuredWidth };
