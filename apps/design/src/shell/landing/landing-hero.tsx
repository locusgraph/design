import { Button } from "@locusgraph/components";
import { ArrowRight as ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { PlaygroundLink } from "../nav/playground-nav";
import { StartWithAgent } from "./actions/start-with-agent";
import { RevealWords } from "./motion/reveal-words";
import { RotatingWord } from "./motion/rotating-word";
import { revealAt, useReveal } from "./motion/use-reveal";

const heroVerbs = ["ask.", "plan.", "wait.", "explain.", "remember."];

export function LandingHero() {
  const ref = useReveal<HTMLElement>({ onLoad: true });
  return (
    <header
      ref={ref}
      data-reveal
      className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-6 pt-24 pb-6 sm:pt-36 sm:pb-10"
    >
      <p className="reveal-item text-sm text-muted-foreground" style={revealAt(60)}>
        An open source design system from LocusGraph
      </p>
      <h1
        className="font-heading text-[2.75rem] leading-[1.04] font-normal tracking-[-0.035em] sm:text-[4rem]"
        style={revealAt(160)}
      >
        <span className="sr-only">Design agents that ask before they act.</span>
        <span aria-hidden>
          <RevealWords text="Design agents that" /> <RotatingWord words={heroVerbs} firstAt={420} />
        </span>
      </h1>
      <div
        className="reveal-item mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
        style={revealAt(620)}
      >
        <StartWithAgent />
        <Button asChild size="lg" variant="outline" className="group/browse rounded-pill">
          <PlaygroundLink href="/components">
            Browse components
            <ArrowRightIcon
              weight="bold"
              aria-hidden
              className="transition-transform duration-200 ease-locus-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:group-hover/browse:translate-x-1"
            />
          </PlaygroundLink>
        </Button>
      </div>
    </header>
  );
}
