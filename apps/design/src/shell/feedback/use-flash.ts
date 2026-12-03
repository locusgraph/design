import { useCallback, useEffect, useRef, useState } from "react";

export const doneHoldMs = 2000;

export function useFlash(duration = doneHoldMs) {
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const flash = useCallback(() => {
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), duration);
  }, [duration]);
  return [on, flash] as const;
}
