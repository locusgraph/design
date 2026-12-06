import { type CSSProperties, useEffect, useRef } from "react";

type RevealOptions = { onLoad?: boolean };

const revealMargin = "0px 0px -12% 0px";

export function useReveal<T extends HTMLElement>({ onLoad = false }: RevealOptions = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const show = () => node.setAttribute("data-revealed", "");
    if (onLoad || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(show);
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        show();
        observer.disconnect();
      },
      { rootMargin: revealMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [onLoad]);
  return ref;
}

export function revealAt(delay: number, index = 0): CSSProperties {
  return { "--reveal-at": `${delay}ms`, "--i": index } as CSSProperties;
}
