import { ArrowRight as ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { PlaygroundLink } from "../../nav/playground-nav";
import { CopyCommand } from "../actions/copy-command";
import { StartWithAgent } from "../actions/start-with-agent";
import { LandingFooter } from "../landing-footer";
import { revealAt, useReveal } from "../motion/use-reveal";
import { Statement } from "./statement";

export function CtaBand() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      aria-labelledby="cta-title"
      className="dark landing-bleed landing-band landing-cta -mb-16 pt-32 sm:pt-44 text-foreground"
    >
      <div className="flex flex-col gap-16 sm:gap-20">
        <Statement
          id="cta-title"
          lead="Your agents, your product."
          accent="your product"
          rest="One system for both."
        />
        <div
          ref={ref}
          data-reveal
          className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-0.5 px-4 sm:px-10 md:grid-cols-2"
        >
          <div
            className="reveal-item flex flex-col gap-5 bg-surface/80 px-6 py-6"
            style={revealAt(0, 0)}
          >
            <span className="flex flex-col gap-1">
              <span className="locus-eyebrow">With an agent</span>
              <span className="text-lg">Paste one prompt.</span>
            </span>
            <StartWithAgent />
          </div>
          <div
            className="reveal-item flex flex-col gap-5 bg-surface/80 px-6 py-6"
            style={revealAt(0, 1)}
          >
            <span className="flex flex-col gap-1">
              <span className="locus-eyebrow">In your codebase</span>
              <span className="text-lg">Copy one part.</span>
            </span>
            <CopyCommand command="pnpm dlx shadcn@latest add @locus/approval" />
            <PlaygroundLink
              href="/installation"
              className="group flex w-fit items-center gap-1.5 text-sm text-muted-foreground locus-focus-ring hover:text-foreground"
            >
              Installation guide
              <ArrowRightIcon
                weight="bold"
                aria-hidden
                className="size-3.5 motion-safe:transition-transform [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5"
              />
            </PlaygroundLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-10">
          <LandingFooter />
        </div>
      </div>
    </section>
  );
}
