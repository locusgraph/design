"use client";

import { SidebarSimple as SidebarIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { useSidebar } from "../../../layout/sidebar/sidebar-context";
import { pressTile } from "./press-tile";

const hoverGatedReveal =
  "transition-opacity duration-150 ease-locus-out group-focus-visible/tile:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:opacity-100";

function AppBrandExpand({ icon }: { icon: React.ReactNode }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      data-slot="app-brand-expand"
      onClick={toggleSidebar}
      title="Expand sidebar (⌘B)"
      className={`group/tile relative mx-auto hidden size-8 place-items-center border border-border bg-muted locus-focus-ring active:scale-[0.94] group-data-[collapsible=icon]:grid ${pressTile}`}
    >
      <span className="grid place-items-center opacity-100 transition-opacity duration-150 ease-locus-out group-focus-visible/tile:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:opacity-0">
        {icon}
      </span>
      <SidebarIcon
        weight="bold"
        aria-hidden
        className={`absolute size-4 text-muted-foreground opacity-0 ${hoverGatedReveal}`}
      />
      <span className="sr-only">Expand sidebar</span>
    </button>
  );
}

export { AppBrandExpand };
