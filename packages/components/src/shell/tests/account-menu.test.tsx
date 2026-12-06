import { House as HomeIcon, Key as KeyIcon } from "@phosphor-icons/react/ssr";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SidebarProvider } from "../../layout/sidebar/sidebar-context";
import { AccountMenu } from "../account/account-menu";
import { PresenceDot } from "../account/presence-dot";
import { AppSidebar } from "../navigation/app-sidebar";

describe("AccountMenu", () => {
  it("shows initials and names the trigger with the presence", () => {
    const html = renderToStaticMarkup(<AccountMenu name="Sonam Dorji" />);
    expect(html).toContain('data-slot="account-menu-trigger"');
    expect(html).toContain('aria-label="Sonam Dorji, Available"');
    expect(html).toContain(">SD<");
    expect(html).toContain('data-status="available"');
  });

  it("follows a controlled presence and can hide it", () => {
    expect(renderToStaticMarkup(<AccountMenu name="Sonam" presence="dnd" />)).toContain(
      'aria-label="Sonam, Do not disturb"'
    );
    const hidden = renderToStaticMarkup(<AccountMenu name="Sonam" showPresence={false} />);
    expect(hidden).not.toContain('data-slot="presence-dot"');
    expect(hidden).toContain('aria-label="Sonam"');
  });

  it("draws a bar through do not disturb only", () => {
    expect(renderToStaticMarkup(<PresenceDot presence="dnd" />)).toContain("<span class");
    expect(renderToStaticMarkup(<PresenceDot presence="away" />)).not.toContain("<span class");
  });
});

describe("AppSidebar brand row and motion", () => {
  const html = renderToStaticMarkup(
    <SidebarProvider>
      <AppSidebar
        brand={{ title: "locus", icon: <span />, href: "/" }}
        groups={[
          {
            label: "Account",
            items: [
              { title: "Home", href: "/", icon: HomeIcon, motion: "lift" },
              { title: "Keys", href: "/keys", icon: KeyIcon },
            ],
          },
        ]}
        activeHref="/"
      />
    </SidebarProvider>
  );

  it("puts the collapse control in the brand row and an expand tile for the icon rail", () => {
    expect(html).toMatch(/data-slot="app-brand"[\s\S]*data-slot="sidebar-trigger"/);
    expect(html).toContain('data-slot="app-brand-expand"');
  });

  it("gives every nav icon a hover motion, growing by default", () => {
    expect(html).toContain('data-nav-motion="lift"');
    expect(html).toContain('data-nav-motion="grow"');
    expect(html).toContain("motion-reduce:rotate-none!");
  });
});
