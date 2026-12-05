import { cn } from "@locusgraph/components";
import { ArrowRight as ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";
import { PlaygroundLink } from "../../nav/playground-nav";
import { revealAt, useReveal } from "../motion/use-reveal";
import { BlocksPreview } from "../previews/blocks-preview";
import { ComponentsPreview, SkeletonsPreview } from "../previews/foundation-previews";
import { MarkPreview } from "../previews/mark-preview";

type Panel = {
  caption: string;
  link: { label: string; href: string };
  preview: React.ReactNode;
  previewClassName?: string;
  tint: string;
};

const panels: Panel[] = [
  {
    caption: "Usage, wallet and plans.",
    link: { label: "Blocks", href: "/blocks" },
    preview: <BlocksPreview />,
    previewClassName: "items-stretch px-6",
    tint: "var(--brand-brush)",
  },
  {
    caption: "Forms, overlays, grids.",
    link: { label: "Components", href: "/components" },
    preview: <ComponentsPreview />,
    tint: "#0078d4",
  },
  {
    caption: "Loading that keeps its shape.",
    link: { label: "Skeletons", href: "/display/skeletons/skeleton-loaders" },
    preview: <SkeletonsPreview />,
    tint: "#10a37f",
  },
  {
    caption: "A mark that shows the work.",
    link: { label: "The mark", href: "/mark" },
    preview: <MarkPreview />,
    tint: "#7c6cf0",
  },
];

function FeaturePanel({ panel, index }: { panel: Panel; index: number }) {
  return (
    <div
      className="landing-panel reveal-item flex min-h-[26rem] flex-col bg-muted/60"
      style={{ ...revealAt(0, index), "--panel-tint": panel.tint } as React.CSSProperties}
    >
      <div
        className={cn("flex flex-1 items-center justify-center px-8 py-10", panel.previewClassName)}
      >
        {panel.preview}
      </div>
      <div className="flex items-end justify-between gap-6 px-6 pb-6">
        <p className="max-w-80 text-lg leading-snug text-pretty">{panel.caption}</p>
        <PlaygroundLink
          href={panel.link.href}
          className="group flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground locus-focus-ring hover:text-foreground"
        >
          {panel.link.label}
          <ArrowRightIcon
            weight="bold"
            aria-hidden
            className="size-3.5 motion-safe:transition-transform [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
          />
        </PlaygroundLink>
      </div>
    </div>
  );
}

export function FeaturePanels() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      data-reveal
      aria-label="What is inside"
      className="mx-auto w-full max-w-5xl px-4 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-0.5 md:grid-cols-2">
        {panels.map((panel, index) => (
          <FeaturePanel key={panel.link.href} panel={panel} index={index} />
        ))}
      </div>
    </section>
  );
}
