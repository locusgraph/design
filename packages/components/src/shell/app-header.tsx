import type * as React from "react";
import { SidebarTrigger } from "../layout/sidebar/sidebar";

type AppHeaderProps = { breadcrumbs?: React.ReactNode; children?: React.ReactNode };

function AppHeader({ breadcrumbs, children }: AppHeaderProps) {
  return (
    <header
      data-slot="app-header"
      className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4 lg:px-6"
    >
      <SidebarTrigger className="-ml-1 md:hidden" />
      {breadcrumbs}
      <div className="ml-auto flex shrink-0 items-center gap-1.5">{children}</div>
    </header>
  );
}

function CommandHint({
  shortcut = "⌘K",
  label = "commands",
}: {
  shortcut?: string;
  label?: string;
}) {
  return (
    <span className="hidden items-center gap-1.5 text-xs text-faint 2xl:flex">
      <kbd className="border border-border bg-muted px-1.5 py-0.5 font-mono text-2xs">
        {shortcut}
      </kbd>
      {label}
    </span>
  );
}

function HeaderDivider() {
  return <span aria-hidden data-slot="app-header-divider" className="mx-1 h-4 w-px bg-border" />;
}

export { AppHeader, CommandHint, HeaderDivider };
