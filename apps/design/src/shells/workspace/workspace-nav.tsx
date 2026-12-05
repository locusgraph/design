import { cn, SidebarMenuButton, SidebarMenuItem } from "@locusgraph/components";
import type { Icon } from "@phosphor-icons/react";
import { Flag as SetupIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";

type IconMotion = "lift" | "rise" | "flip" | "open" | "tip" | "turn" | "grow";

type WorkspaceNavItem = {
  title: string;
  href: string;
  icon: Icon;
  motion: IconMotion;
  count?: number;
};

const iconMotion: Record<IconMotion, string> = {
  lift: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-translate-y-px [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-106",
  rise: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-translate-y-0.5",
  flip: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-8 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-104",
  open: "origin-[30%_90%] [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-8",
  tip: "origin-[20%_90%] [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-10 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-104",
  turn: "duration-240 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:rotate-45",
  grow: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-108",
};

const iconBase =
  "transition-[translate,rotate,scale,color] duration-200 ease-locus-out motion-reduce:translate-none! motion-reduce:rotate-none! motion-reduce:scale-none!";

const rowPress =
  "transition-[width,height,padding,background-color,color,scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100";

function tooltipFor(item: WorkspaceNavItem) {
  return item.count ? `${item.title} (${item.count})` : item.title;
}

function WorkspaceNavRow({ item, active = false }: { item: WorkspaceNavItem; active?: boolean }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={tooltipFor(item)} className={rowPress}>
        <a href={item.href} className="group/nav">
          <item.icon
            weight={active ? "fill" : "bold"}
            aria-hidden
            className={cn(iconBase, iconMotion[item.motion])}
          />
          <span className="truncate">{item.title}</span>
          {item.count ? (
            <span className="ml-auto min-w-5 bg-background px-1.5 py-px text-center text-2xs font-medium text-muted-foreground tabular-nums shadow-[inset_0_0_0_1px_var(--locus-border)] rounded-pill group-data-[collapsible=icon]:sr-only">
              <span className="sr-only">, </span>
              {item.count}
            </span>
          ) : null}
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

const ringLength = 2 * Math.PI * 6.5;

function SetupRing({ done, total }: { done: number; total: number }) {
  const offset = ringLength * (1 - Math.min(done / total, 1));
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="size-3.5 shrink-0 -rotate-90">
      <circle
        cx="8"
        cy="8"
        r="6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity={0.2}
      />
      <circle
        cx="8"
        cy="8"
        r="6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={ringLength}
        style={{ "--ring-offset": offset, "--ring-length": ringLength } as React.CSSProperties}
        className="[stroke-dashoffset:var(--ring-offset)] transition-[stroke-dashoffset] duration-700 ease-locus-out starting:[stroke-dashoffset:var(--ring-length)] motion-reduce:transition-none"
      />
    </svg>
  );
}

type SetupProgressRowProps = { done: number; total: number; href: string; active?: boolean };

function SetupProgressRow({ done, total, href, active = false }: SetupProgressRowProps) {
  const complete = done >= total;
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={active}
        tooltip={`Get set up (${done} of ${total})`}
        data-complete={complete ? "" : undefined}
        className={cn(
          rowPress,
          "bg-[color-mix(in_oklab,var(--locus-interactive)_9%,transparent)] text-interactive shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--locus-interactive)_22%,transparent)] hover:text-interactive data-[active=true]:text-interactive [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_oklab,var(--locus-interactive)_15%,transparent)] data-[active=true]:bg-[color-mix(in_oklab,var(--locus-interactive)_15%,transparent)]",
          "data-complete:bg-transparent data-complete:text-sidebar-foreground data-complete:shadow-none"
        )}
      >
        <a href={href} className="group/nav">
          <SetupIcon weight="bold" aria-hidden className={cn(iconBase, iconMotion.tip)} />
          <span className="truncate">Get set up</span>
          <span className="ml-auto flex items-center gap-1.5 text-2xs font-medium tabular-nums group-data-[collapsible=icon]:sr-only">
            <span>
              <span className="sr-only">, </span>
              {done}/{total}
            </span>
            <SetupRing done={done} total={total} />
          </span>
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export { SetupProgressRow, type WorkspaceNavItem, WorkspaceNavRow };
