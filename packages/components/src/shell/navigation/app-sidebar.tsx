import type * as React from "react";
import { Sidebar, SidebarRail } from "../../layout/sidebar/sidebar";
import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "../../layout/sidebar/sidebar-sections";
import type { LinkComponent } from "../link";
import { type AppBrand, AppBrandRow } from "./brand/app-brand";
import { type AppNavGroup, type AppNavItem, NavGroup } from "./nav-group";

type AppSidebarProps = {
  brand: AppBrand;
  groups: AppNavGroup[];
  bottomItems?: AppNavItem[];
  footer?: React.ReactNode;
  activeHref: string;
  linkComponent?: LinkComponent | "a";
};

function AppSidebar({
  brand,
  groups,
  bottomItems,
  footer,
  activeHref,
  linkComponent = "a",
}: AppSidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b border-border py-0">
        <AppBrandRow brand={brand} Link={linkComponent} />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main" className="flex flex-1 flex-col">
          {groups.map((group) => (
            <NavGroup
              key={group.label}
              group={group}
              activeHref={activeHref}
              Link={linkComponent}
            />
          ))}
          {bottomItems && bottomItems.length > 0 && (
            <NavGroup
              group={{ label: "", items: bottomItems }}
              activeHref={activeHref}
              Link={linkComponent}
              className="mt-auto"
            />
          )}
        </nav>
      </SidebarContent>
      {footer && <SidebarFooter className="border-t border-border">{footer}</SidebarFooter>}
      <SidebarRail />
    </Sidebar>
  );
}

export { type AppBrand, AppSidebar };
