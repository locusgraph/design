import { darkColors, lightColors } from "@locusgraph/tokens";
import { useEffect } from "react";
import type { Theme } from "../../url-state";

export type Motion = "lively" | "calm";

const readingPaper = "#f4ecd8";

const browserBarColor: Record<Theme, string> = {
  dark: darkColors.background,
  light: lightColors.background,
  reading: readingPaper,
};

export function motionForTheme(theme: Theme): Motion {
  return theme === "reading" ? "calm" : "lively";
}

export function applyDocumentTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("reading", theme === "reading");
  root.style.colorScheme = theme === "dark" ? "dark" : "light";
  root.dataset.motion = motionForTheme(theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", browserBarColor[theme]);
}

export function useDocumentTheme(theme: Theme) {
  useEffect(() => {
    applyDocumentTheme(theme);
  }, [theme]);
}

export function colorSchemeOf(theme: Theme): "dark" | "light" {
  return theme === "dark" ? "dark" : "light";
}
