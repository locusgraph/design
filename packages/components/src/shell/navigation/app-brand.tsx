"use client";

import { SidebarSimple as SidebarIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { SidebarTrigger } from "../../layout/sidebar/sidebar";
import { useSidebar } from "../../layout/sidebar/sidebar-context";
import type { LinkComponent } from "../link";

type AppBrand = { title: React.ReactNode; subtitle?: string; icon: React.ReactNode; href: string };

const pressTile =
  "transition-[scale,background-color] duration-150 ease-locus-out motion-reduce:active:scale-100";

const hoverGatedReveal =
  "transition-opacity duration-150 ease-locus-out group-focus-visible/tile:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:opacity-100";

function BrandTile({ children }: { children: React.ReactNode }) {
  return (
    <span
      data-slot="app-brand-icon"
      className="grid size-8 shrink-0 place-items-center border border-border bg-muted"
    >
      {children}
    </span>
  );
}

function ExpandTile({ brand }: { brand: AppBrand }) {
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
        {brand.icon}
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

function CollapseButton() {
  return (
    <SidebarTrigger
      title="Collapse sidebar (⌘B)"
      className="shrink-0 text-muted-foreground max-md:hidden"
    />
  );
}

function AppBrandRow({ brand, Link }: { brand: AppBrand; Link: LinkComponent | "a" }) {
  return (
    <>
      <div
        data-slot="app-brand"
        className="flex items-center gap-1 group-data-[collapsible=icon]:hidden"
      >
        <Link
          href={brand.href}
          className={`flex min-w-0 flex-1 items-center gap-2.5 p-1 locus-focus-ring active:scale-[0.98] [@media(hover:hover)_and_(pointer:fine)]:hover:bg-sidebar-accent ${pressTile}`}
        >
          <BrandTile>{brand.icon}</BrandTile>
          <span className="grid min-w-0 leading-tight">
            <span className="truncate text-sm font-semibold tracking-tight">{brand.title}</span>
            {brand.subtitle && (
              <span className="truncate text-xs text-muted-foreground">{brand.subtitle}</span>
            )}
          </span>
        </Link>
        <CollapseButton />
      </div>
      <ExpandTile brand={brand} />
    </>
  );
}

export { type AppBrand, AppBrandRow };
