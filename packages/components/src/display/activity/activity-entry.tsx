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
        "rounded-lg py-2 pl-3 transition-colors duration-200 hover:bg-foreground/[0.03]",
        className
      )}
      {...props}
    >
      <a
        href={href}
        data-slot="activity-entry-link"
        className="flex items-start gap-3 no-underline locus-focus-ring"
      >
        <span
          aria-hidden
          className="flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-xs text-foreground/45 [&_img]:size-4 [&_svg]:size-4"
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
      <mark className="box-decoration-clone bg-[color-mix(in_oklch,oklch(0.97_0.17_108)_40%,var(--locus-background))] text-[13px] leading-5 text-foreground">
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
        "mt-2 ml-7 aspect-[16/10] overflow-hidden rounded-lg border bg-background [&_img]:size-full [&_img]:object-cover",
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
