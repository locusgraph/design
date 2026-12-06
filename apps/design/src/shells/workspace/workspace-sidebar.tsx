import {
  Button,
  Kbd,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarRail,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useSidebar,
} from "@locusgraph/components";
import {
  ChatsCircle as AskIcon,
  CalendarBlank as CalendarIcon,
  House as HomeIcon,
  SunHorizon as MyDayIcon,
  Users as PeopleIcon,
  FolderSimple as ProjectsIcon,
  GearSix as SettingsIcon,
  SidebarSimple as SidebarIcon,
  BookOpen as WikiIcon,
} from "@phosphor-icons/react/ssr";
import { SetupProgressRow, type WorkspaceNavItem, WorkspaceNavRow } from "./workspace-nav";

const groups: { label: string; items: WorkspaceNavItem[] }[] = [
  {
    label: "Work",
    items: [
      { title: "Home", href: "#home", icon: HomeIcon, motion: "lift" },
      { title: "My Day", href: "#my-day", icon: MyDayIcon, motion: "rise", count: 3 },
      { title: "Calendar", href: "#calendar", icon: CalendarIcon, motion: "flip" },
    ],
  },
  {
    label: "Team",
    items: [
      { title: "Projects", href: "#projects", icon: ProjectsIcon, motion: "grow" },
      { title: "Wiki", href: "#wiki", icon: WikiIcon, motion: "open" },
      { title: "People", href: "#people", icon: PeopleIcon, motion: "grow" },
    ],
  },
];

const bottomItems: WorkspaceNavItem[] = [
  { title: "Ask locus", href: "#ask", icon: AskIcon, motion: "tip" },
  { title: "Settings", href: "#settings", icon: SettingsIcon, motion: "turn" },
];

const pressTile =
  "transition-transform duration-150 ease-locus-out active:scale-[0.94] motion-reduce:active:scale-100";

function BrandMark() {
  return (
    <span
      aria-hidden
      className="size-2.5 rotate-45 bg-foreground transition-[rotate] duration-300 ease-locus-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/brand:rotate-[135deg]"
    />
  );
}

function ExpandTile({ onExpand }: { onExpand: () => void }) {
  return (
    <button
      type="button"
      onClick={onExpand}
      aria-label="Expand sidebar"
      title="Expand sidebar (⌘B)"
      className={`group/tile relative mx-auto grid size-8 place-items-center border border-border bg-muted locus-focus-ring ${pressTile}`}
    >
      <span className="grid place-items-center transition-opacity duration-150 group-focus-visible/tile:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:opacity-0">
        <BrandMark />
      </span>
      <SidebarIcon
        weight="bold"
        aria-hidden
        className="absolute size-4 text-muted-foreground opacity-0 transition-opacity duration-150 group-focus-visible/tile:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:opacity-100"
      />
    </button>
  );
}

function BrandRow() {
  const { state, isMobile, toggleSidebar } = useSidebar();
  if (state === "collapsed" && !isMobile) return <ExpandTile onExpand={toggleSidebar} />;
  return (
    <div className="flex items-center gap-1">
      <a
        href="#home"
        className={`group/brand flex min-w-0 flex-1 items-center gap-2.5 rounded-md p-1 locus-focus-ring [@media(hover:hover)_and_(pointer:fine)]:hover:bg-sidebar-accent ${pressTile} active:scale-[0.98]`}
      >
        <span className="grid size-8 shrink-0 place-items-center border border-border bg-muted">
          <BrandMark />
        </span>
        <span className="grid min-w-0 leading-tight">
          <span className="truncate text-sm font-semibold tracking-tight">Phel Studio</span>
          <span className="truncate text-xs text-muted-foreground">Workspace</span>
        </span>
      </a>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="size-7 shrink-0 text-muted-foreground"
          >
            <SidebarIcon weight="bold" aria-hidden />
            <span className="sr-only">Collapse sidebar</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="flex items-center gap-2">
          Collapse sidebar <Kbd>⌘B</Kbd>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

function WorkspaceSidebar({ activeHref }: { activeHref: string }) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-14 justify-center border-b border-border py-0">
        <BrandRow />
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main" className="flex flex-1 flex-col">
          <SidebarGroup className="pb-0">
            <SidebarGroupContent>
              <SidebarMenu>
                <SetupProgressRow
                  done={3}
                  total={5}
                  href="#setup"
                  active={activeHref === "#setup"}
                />
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          {groups.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <WorkspaceNavRow
                      key={item.href}
                      item={item}
                      active={item.href === activeHref}
                    />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          <SidebarGroup className="mt-auto">
            <SidebarGroupContent>
              <SidebarMenu>
                {bottomItems.map((item) => (
                  <WorkspaceNavRow key={item.href} item={item} active={item.href === activeHref} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </nav>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

export { WorkspaceSidebar };
