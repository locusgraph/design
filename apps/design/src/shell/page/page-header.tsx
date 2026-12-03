import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@locusgraph/components";
import {
  ArrowLeft as ArrowLeftIcon,
  ArrowRight as ArrowRightIcon,
} from "@phosphor-icons/react/ssr";
import type { DemoIndexEntry } from "../../registry/load-demos";
import { CopyButton } from "../feedback/copy-button";
import { PlaygroundLink } from "../nav/playground-nav";
import { withInlineCode } from "./prose/inline-code";

type PageHeaderProps = {
  title: string;
  description: string;
  markdown: string;
  previous?: DemoIndexEntry;
  next?: DemoIndexEntry;
};

function CopyPageButton({ markdown }: { markdown: string }) {
  return (
    <CopyButton
      variant="secondary"
      size="sm"
      text={markdown}
      label="Copy page"
      labelClassName="sr-only sm:not-sr-only"
    />
  );
}

function NeighborButton({
  entry,
  direction,
}: {
  entry?: DemoIndexEntry;
  direction: "previous" | "next";
}) {
  const Icon = direction === "previous" ? ArrowLeftIcon : ArrowRightIcon;
  const label = direction === "previous" ? "Previous" : "Next";
  if (!entry) {
    return (
      <Button variant="secondary" size="icon-sm" disabled aria-label={`No ${direction} page`}>
        <Icon weight="bold" aria-hidden />
      </Button>
    );
  }
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button asChild variant="secondary" size="icon-sm">
          <PlaygroundLink
            href={`/${entry.path}`}
            direction={direction === "previous" ? "back" : "forward"}
            aria-label={`${label}: ${entry.title}`}
          >
            <Icon weight="bold" aria-hidden />
          </PlaygroundLink>
        </Button>
      </TooltipTrigger>
      <TooltipContent>{entry.title}</TooltipContent>
    </Tooltip>
  );
}

export function PageHeader({ title, description, markdown, previous, next }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4 md:items-start">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <div className="flex shrink-0 items-center gap-2">
          <CopyPageButton markdown={markdown} />
          <NeighborButton entry={previous} direction="previous" />
          <NeighborButton entry={next} direction="next" />
        </div>
      </div>
      <div className="typeset locus-typeset-docs text-balance text-muted-foreground md:max-w-[80%]">
        <p>{withInlineCode(description)}</p>
      </div>
    </header>
  );
}
