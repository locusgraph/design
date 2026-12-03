"use client";

import { useLayoutEffect, useRef, useState } from "react";

function useMeasuredHeight<Measured extends HTMLElement>() {
  const target = useRef<Measured>(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const element = target.current;
    if (!element) return;
    const measure = () => setHeight(element.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [target, height] as const;
}

export { useMeasuredHeight };
