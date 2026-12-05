import type { Icon as IconType } from "@phosphor-icons/react";
import type * as React from "react";
import { cn } from "../../cn";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../../layout/sidebar/sidebar-menu";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
} from "../../layout/sidebar/sidebar-sections";
import type { LinkComponent } from "../link";
import { type NavIconMotion, navIconBase, navIconMotion, navRowPress } from "./nav-icon-motion";

type AppNavItem = {
  title: string;
  href: string;
  icon: IconType;
  external?: boolean;
  count?: number;
  motion?: NavIconMotion;
};

type AppNavGroup = { label: string; items: AppNavItem[] };

type NavGroupProps = {
  group: AppNavGroup;
  activeHref: string;
  Link: LinkComponent | "a";
  className?: string;
};

function isActiveHref(itemHref: string, activeHref: string) {
  return activeHref === itemHref || activeHref.startsWith(`${itemHref}/`);
}

function hasCount(item: AppNavItem): item is AppNavItem & { count: number } {
  return item.count !== undefined && item.count > 0;
}

function tooltipFor(item: AppNavItem) {
  return hasCount(item) ? `${item.title} (${item.count})` : item.title;
}

function NavItemCount({ count }: { count: number }) {
  return (
    <span
      data-slot="app-nav-count"
      className="ml-auto min-w-5 rounded-pill bg-background px-1.5 py-px text-center text-2xs font-medium text-muted-foreground tabular-nums shadow-[inset_0_0_0_1px_var(--locus-border)] group-data-[collapsible=icon]:sr-only"
    >
      <span className="sr-only">, </span>
      {count}
    </span>
  );
}

function NavItemLink({
  item,
  Link,
  active,
  className,
  ...props
}: React.ComponentProps<"a"> & { item: AppNavItem; Link: LinkComponent | "a"; active: boolean }) {
  const linkClassName = cn("group/nav", className);
  const content = (
    <>
      <item.icon
        weight={active ? "fill" : "bold"}
        aria-hidden
        data-nav-motion={item.motion ?? "grow"}
        className={cn(navIconBase, navIconMotion[item.motion ?? "grow"])}
      />
      <span className="truncate">{item.title}</span>
      {hasCount(item) && <NavItemCount count={item.count} />}
    </>
  );
  if (item.external) {
    return (
      <a {...props} className={linkClassName} href={item.href} target="_blank" rel="noreferrer">
        {content}
        <span className="sr-only">, opens in a new tab</span>
      </a>
    );
  }
  return (
    <Link {...props} className={linkClassName} href={item.href}>
      {content}
    </Link>
  );
}

function NavGroup({ group, activeHref, Link, className }: NavGroupProps) {
  return (
    <SidebarGroup className={className}>
      {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {group.items.map((item) => {
            const active = isActiveHref(item.href, activeHref);
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={tooltipFor(item)}
                  className={navRowPress}
                >
                  <NavItemLink item={item} Link={Link} active={active} />
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export { type AppNavGroup, type AppNavItem, isActiveHref, NavGroup };
