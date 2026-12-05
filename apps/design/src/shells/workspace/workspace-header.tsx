import {
  Breadcrumbs,
  NotificationPopover,
  SidebarTrigger,
  ThemeToggle,
  useNotifications,
} from "@locusgraph/components";
import { useShellTheme } from "../content/use-shell-theme";
import { WorkspaceAccount } from "./workspace-account";
import { workspaceInbox, workspaceNow } from "./workspace-inbox";

function WorkspaceHeader({ page }: { page: string }) {
  const [theme, setTheme] = useShellTheme();
  const inbox = useNotifications(workspaceInbox);
  return (
    <header
      data-slot="app-header"
      className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background px-4"
    >
      <SidebarTrigger className="-ml-1 md:hidden" />
      <Breadcrumbs items={[{ label: "Phel Studio", href: "#home" }, { label: page }]} />
      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        <ThemeToggle theme={theme} onThemeChange={setTheme} />
        <NotificationPopover
          items={inbox.items}
          now={workspaceNow}
          title="Inbox"
          onOpen={(item) => inbox.markRead([item.id])}
          onDone={inbox.markDone}
          onSnooze={(item) => inbox.snooze(item)}
          onRestore={inbox.restore}
          onMarkAllRead={inbox.markRead}
        />
        <span aria-hidden className="mx-1 h-4 w-px bg-border" />
        <WorkspaceAccount />
      </div>
    </header>
  );
}

export { WorkspaceHeader };
