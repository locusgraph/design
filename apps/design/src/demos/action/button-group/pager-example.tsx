import { Button, ButtonGroup, ButtonGroupText } from "@locusgraph/components";
import {
  CaretLeft as ChevronLeftIcon,
  CaretRight as ChevronRightIcon,
} from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { CountRoll } from "./count-roll";

const pageCount = 8;

export function PagerExample() {
  const [page, setPage] = useState(2);
  return (
    <ButtonGroup aria-label="Invoice pages">
      <Button
        variant="outline"
        size="icon"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => setPage((current) => current - 1)}
      >
        <ChevronLeftIcon weight="bold" aria-hidden data-icon-motion="lean-left" />
      </Button>
      <ButtonGroupText className="relative min-w-34 justify-center tabular-nums">
        <span aria-live="polite">
          <span className="text-muted-foreground">Page </span>
          <CountRoll value={page}>
            <span className="font-medium text-foreground">{page}</span>
          </CountRoll>
          <span className="text-muted-foreground"> of {pageCount}</span>
        </span>
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-px z-10 h-px origin-left bg-foreground/60 transition-[scale] duration-200 ease-(--ease-locus-out) motion-reduce:transition-none"
          style={{ scale: `${page / pageCount} 1` }}
        />
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon"
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={() => setPage((current) => current + 1)}
      >
        <ChevronRightIcon weight="bold" aria-hidden data-icon-motion="lean-right" />
      </Button>
    </ButtonGroup>
  );
}
