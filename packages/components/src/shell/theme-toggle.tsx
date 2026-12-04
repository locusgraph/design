"use client";

import { Moon as MoonIcon, Sun as SunIcon } from "@phosphor-icons/react/ssr";
import { Button } from "../action/button";

type Theme = "light" | "dark";

type ThemeToggleProps = { theme: Theme; onThemeChange: (theme: Theme) => void };

function ThemeToggle({ theme, onThemeChange }: ThemeToggleProps) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={() => onThemeChange(nextTheme)}
    >
      <SunIcon
        weight="bold"
        aria-hidden
        className="scale-100 rotate-0 transition-[scale,rotate,opacity,filter] duration-200 ease-locus-out dark:scale-50 dark:-rotate-90 dark:opacity-0 dark:blur-[2px]"
      />
      <MoonIcon
        weight="bold"
        aria-hidden
        className="absolute scale-50 rotate-90 opacity-0 blur-[2px] transition-[scale,rotate,opacity,filter] duration-200 ease-locus-out dark:scale-100 dark:rotate-0 dark:opacity-100 dark:blur-none"
      />
    </Button>
  );
}

export { ThemeToggle };
