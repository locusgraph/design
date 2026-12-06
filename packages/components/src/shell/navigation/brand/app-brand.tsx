import type * as React from "react";
import { SidebarTrigger } from "../../../layout/sidebar/sidebar";
import type { LinkComponent } from "../../link";
import { AppBrandExpand } from "./app-brand-expand";
import { pressTile } from "./press-tile";

type AppBrand = { title: React.ReactNode; subtitle?: string; icon: React.ReactNode; href: string };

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
      <AppBrandExpand icon={brand.icon} />
    </>
  );
}

export { type AppBrand, AppBrandRow };
