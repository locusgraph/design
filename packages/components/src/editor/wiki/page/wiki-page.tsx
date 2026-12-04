import type * as React from "react";
import { cn } from "../../../cn";

type WikiPageSize = "s" | "m" | "l";

const sizeClasses: Record<WikiPageSize, string> = {
  s: "text-[14px]",
  m: "text-[15px]",
  l: "text-[16.5px]",
};

type WikiPageProps = React.ComponentProps<"article"> & {
  size?: WikiPageSize;
  fullWidth?: boolean;
  cover?: React.ReactNode;
};

function WikiPage({ size = "m", fullWidth, cover, className, children, ...props }: WikiPageProps) {
  return (
    <article
      data-slot="wiki-page"
      data-size={size}
      data-full-width={fullWidth ? "" : undefined}
      className={cn("group/wiki-page flex min-w-0 flex-col bg-background", className)}
      {...props}
    >
      {cover}
      <div
        className={cn(
          "mx-auto w-full px-6 pb-12 sm:px-12",
          sizeClasses[size],
          fullWidth ? "max-w-none" : "max-w-[calc(44em+6rem)]",
          cover ? "pt-6" : "pt-10"
        )}
      >
        {children}
      </div>
    </article>
  );
}

function WikiPageTopbar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="wiki-page-topbar"
      className={cn(
        "flex h-11 items-center gap-2 border-b px-3 text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export { WikiPage, type WikiPageProps, type WikiPageSize, WikiPageTopbar };
