import { AppShell } from "@locusgraph/components";
import { HomeChatPage } from "../patterns/workspace/home-chat-page";
import { defineShell } from "./registry/define-shell";
import { WorkspaceHeader } from "./workspace/workspace-header";
import { workspaceNow } from "./workspace/workspace-inbox";
import { WorkspaceSidebar } from "./workspace/workspace-sidebar";

function WorkspaceShell() {
  return (
    <AppShell
      sidebar={<WorkspaceSidebar activeHref="#home" />}
      header={<WorkspaceHeader page="Home" />}
      bodyClassName="p-0 lg:p-0"
    >
      <HomeChatPage now={workspaceNow} />
    </AppShell>
  );
}

export default defineShell({
  title: "Workspace Shell",
  description:
    "A team workspace in the Crelius layout. The brand row holds the collapse control, and collapsed, the logo tile turns into the expand button on hover. A setup checklist sits on top with its progress ring, your pages sit above the team's, and Ask and Settings are pinned to the bottom. Every nav icon acts out its place on hover (the house lifts, the calendar flips, the gear turns), rows dip on press, and all of it stands still under reduced motion. The header keeps the breadcrumb, then three quiet controls: the theme, the inbox bell and your avatar, whose menu sets your presence. The body is the Home Chat Page, with its composer pinned to the bottom.",
  importLine:
    'import { AppShell, Sidebar, SidebarMenuButton, NotificationPopover, DropdownMenu } from "@locusgraph/components";',
  component: WorkspaceShell,
});
