import { CopyCommand } from "../actions/copy-command";
import { revealAt, useReveal } from "../motion/use-reveal";

const steps = [
  {
    title: "Install.",
    detail: "Plain npm packages.",
    code: "pnpm add @locusgraph/components",
    prompt: true,
  },
  {
    title: "Import the theme.",
    detail: "One stylesheet, light and dark.",
    code: '@import "@locusgraph/components/theme.css";',
    prompt: false,
  },
  {
    title: "Build.",
    detail: "Server first, client when needed.",
    code: 'import { Button } from "@locusgraph/components";',
    prompt: false,
  },
];

export function InstallRow() {
  const ref = useReveal<HTMLElement>();
  return (
    <section
      ref={ref}
      data-reveal
      aria-label="Install"
      className="mx-auto w-full max-w-5xl px-4 sm:px-10"
    >
      <ol className="flex flex-col divide-y border-y">
        {steps.map((step, index) => (
          <li
            key={step.title}
            style={revealAt(0, index)}
            className="reveal-item grid grid-cols-1 items-center gap-4 py-6 md:grid-cols-[2.5rem_minmax(0,1fr)_minmax(0,1.35fr)] md:gap-6"
          >
            <span className="font-mono text-xs text-[var(--brand-brush)]">0{index + 1}</span>
            <span className="flex flex-col gap-1">
              <span className="text-lg">{step.title}</span>
              <span className="text-sm text-pretty text-muted-foreground">{step.detail}</span>
            </span>
            <CopyCommand command={step.code} prompt={step.prompt} />
          </li>
        ))}
      </ol>
    </section>
  );
}
