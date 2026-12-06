import { useSyncExternalStore } from "react";

export type SystemTheme = "dark" | "light";

const darkQuery = "(prefers-color-scheme: dark)";

export function systemTheme(): SystemTheme {
  if (typeof matchMedia !== "function") return "dark";
  return matchMedia(darkQuery).matches ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  if (typeof matchMedia !== "function") return () => {};
  const query = matchMedia(darkQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useSystemTheme(): SystemTheme {
  return useSyncExternalStore(subscribe, systemTheme, () => "dark");
}
