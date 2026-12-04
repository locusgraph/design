import { Globe as GlobeIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { cn } from "../../cn";

type ActivityEntryProps = Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
};

function ActivityEntry({ title, href, icon, className, children, ...props }: ActivityEntryProps) {
  return (
    <li
      data-slot="activity-entry"
      className={cn(
        "group/entry relative rounded-lg py-2 pl-3 transition-colors duration-150 ease-locus-out has-focus-visible:bg-accent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-accent active:bg-foreground/10",
        className
      )}
      {...props}
    >
      <a
        href={href}
        data-slot="activity-entry-link"
        className="flex items-start gap-3 no-underline outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring/70"
      >
        <span
          aria-hidden
          className="flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-xs text-foreground/45 transition-colors duration-150 ease-locus-out [@media(hover:hover)_and_(pointer:fine)]:group-hover/entry:text-foreground/80 [&_img]:size-4 [&_svg]:size-4"
        >
          {icon ?? <GlobeIcon weight="bold" />}
        </span>
        <span className="min-w-0 flex-1 text-sm font-medium wrap-break-word text-foreground">
          <span data-slot="activity-entry-title">{title}</span>
        </span>
      </a>
      {children ? <div className="flex flex-col">{children}</div> : null}
    </li>
  );
}

function ActivityHighlights({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="activity-highlights"
      className={cn("my-2 ml-7 flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function ActivityHighlight({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="activity-highlight" className={cn("m-0", className)} {...props}>
      <mark className="box-decoration-clone bg-[color-mix(in_oklch,oklch(0.97_0.17_108)_40%,var(--locus-background))] text-code leading-5 text-foreground">
        {children}
      </mark>
    </p>
  );
}

function ActivityPreview({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="activity-preview"
      className={cn(
        "mt-2 ml-7 aspect-[16/10] overflow-hidden rounded-lg border bg-background transition-colors duration-150 ease-locus-out group-has-focus-visible/entry:border-foreground/20 [@media(hover:hover)_and_(pointer:fine)]:group-hover/entry:border-foreground/20 [&_img]:size-full [&_img]:object-cover",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export {
  ActivityEntry,
  type ActivityEntryProps,
  ActivityHighlight,
  ActivityHighlights,
  ActivityPreview,
};
