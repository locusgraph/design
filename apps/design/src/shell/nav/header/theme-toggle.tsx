import { Button } from "@locusgraph/components";
import {
  BookOpenText as BookOpenTextIcon,
  Moon as MoonIcon,
  Sun as SunIcon,
} from "@phosphor-icons/react/ssr";
import type { MouseEvent } from "react";
import type { Theme } from "../../../url-state";
import { nextTheme, switchTheme } from "../../theme/theme-switch";

const themeName: Record<Theme, string> = { dark: "dark", light: "light", reading: "reading" };

export function ThemeToggle({ theme }: { theme: Theme }) {
  const next = nextTheme(theme);
  const label = `Switch to ${themeName[next]} theme`;
  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const pressedWithKeyboard = event.detail === 0;
    switchTheme(theme, next, pressedWithKeyboard);
  };
  return (
    <Button
      variant="outline"
      size="icon-sm"
      className="theme-toggle"
      data-theme-state={theme}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <span className="theme-toggle-glyphs" aria-hidden>
        <SunIcon weight="bold" className="theme-toggle-sun" />
        <MoonIcon weight="bold" className="theme-toggle-moon" />
        <BookOpenTextIcon weight="bold" className="theme-toggle-book" />
      </span>
    </Button>
  );
}
