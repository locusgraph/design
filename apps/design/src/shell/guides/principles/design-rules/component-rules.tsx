import type { PageSection } from "@locusgraph/components";
import { DocLink, GuideSection, Prose } from "../../guide-layout";

export const componentRulesSections: PageSection[] = [
  { id: "rule-build-from-the-kit", title: "Build from the kit" },
  { id: "rule-surfaces", title: "Surfaces, corners and colour" },
  { id: "rule-every-state", title: "Every state, every time" },
  { id: "rule-component-api", title: "One shape for every API" },
  { id: "rule-code-rules", title: "Code the compiler can trust" },
];

export function ComponentRules() {
  return (
    <>
      <GuideSection id="rule-build-from-the-kit" title="Build from the kit">
        <Prose>
          <ul>
            <li>
              Before you write a component, search the docs and the registry. Compose the parts that
              exist (<code>Button</code>, <code>Popover</code>, <code>ToggleGroup</code>,{" "}
              <code>RuleGrid</code>) before you add a new one.
            </li>
            <li>
              Compound components split into named parts, as <code>NotificationPopover</code> wraps{" "}
              <code>NotificationBell</code> and <code>NotificationCenter</code>. Every part can be
              used alone.
            </li>
            <li>
              Each view has one primary action. Toolbars and row actions use ghost icon buttons;
              secondary actions use outline.
            </li>
            <li>
              Product sections in <code>blocks</code> take props and callbacks and never fetch.
            </li>
            <li>
              Every part is documented on its own page, with a playground, a control for each
              variant, examples with source and the prop table. See{" "}
              <DocLink href="/for-agents">For agents</DocLink>.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-surfaces" title="Surfaces, corners and colour">
        <Prose>
          <ul>
            <li>
              Radius comes from the scale or <code>rounded-pill</code>, never{" "}
              <code>rounded-full</code> or a fixed value. Containers are square; anything filled
              that you press is a pill.
            </li>
            <li>
              Floating surfaces get a hairline, <code>ring-1 ring-foreground/10</code> or{" "}
              <code>border</code>. Components never use <code>shadow-overlay</code>; the overlay
              shell owns the shadow.
            </li>
            <li>
              Colour is a token, never a hex. To tint something, mix tokens:{" "}
              <code>color-mix(in oklab, var(--locus-memory) 30%, transparent)</code>.
            </li>
            <li>
              Colour means state: interactive, good, warn, destructive and memory. A count badge on
              a bell is interactive, not red, because red is kept for failure.
            </li>
            <li>
              Icons are Phosphor, from <code>@phosphor-icons/react/ssr</code>, rendered{" "}
              <code>weight="bold"</code> and <code>aria-hidden</code>. When an icon has to act
              something out, draw it as an SVG with separate parts, as the archive box does.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-every-state" title="Every state, every time">
        <Prose>
          <p>
            A component isn't done until every state is designed and shown in its demo: rest, hover,
            press, focus, disabled, invalid, loading, empty and error.
          </p>
          <ul>
            <li>
              Focus uses <code>locus-focus-ring</code>, or <code>locus-focus-ring-inset</code>{" "}
              inside a grid cell or list.
            </li>
            <li>
              Press dips to 97% with <code>active:not-disabled:scale-[0.97]</code>, and stays still
              under reduced motion with <code>motion-reduce:active:scale-100</code>.
            </li>
            <li>
              When a control is busy but must keep focus, mark it <code>aria-disabled</code> and
              block pointer events. A real <code>disabled</code> drops focus and closes whatever
              revealed the control.
            </li>
            <li>
              Empty states say what is missing and what comes next, in one sentence, and have their
              own icon.
            </li>
            <li>
              Loading states are skeletons with the same layout as the loaded content, so nothing
              jumps when data arrives.
            </li>
            <li>
              Results are announced. Use a visually hidden <code>role="status"</code> or a live
              region for "Copied", "Saved" or a new notification.
            </li>
            <li>
              Lists can be driven by keyboard, with ↑ and ↓ to move and a letter for the main action
              (E to mark done). Show the keys in a footer hint.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-component-api" title="One shape for every API">
        <Prose>
          <ul>
            <li>
              State can be controlled or uncontrolled: <code>value</code>, <code>defaultValue</code>{" "}
              and <code>onValueChange</code>, the way Radix names them.
            </li>
            <li>
              Variants are a short union: <code>size</code> is <code>s | m | l</code> or the control
              sizes, and <code>indicator</code> is <code>count | dot | none</code>. Use{" "}
              <code>cva</code> for variants and <code>cn</code> to merge <code>className</code>{" "}
              last.
            </li>
            <li>
              Anything that reads the clock takes a <code>now</code> prop, so demos and tests stay
              still.
            </li>
            <li>
              Root elements set <code>data-slot</code>. State that styles children goes in{" "}
              <code>data-*</code> attributes, read with <code>in-data-*</code>,{" "}
              <code>has-data-*</code> and <code>group-*</code> variants instead of JavaScript.
            </li>
            <li>
              Copy is short, sentence case, and says what happens: "Mark done", "Snooze until
              tomorrow", "Show all 12".
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-code-rules" title="Code the compiler can trust">
        <Prose>
          <ul>
            <li>
              Files stay under 200 lines and folders under five files. Split by responsibility into
              named parts and subfolders.
            </li>
            <li>No comments. Names explain the code; extract a function when they can't.</li>
            <li>
              The React Compiler must not bail out. Don't read or write refs during render, and keep{" "}
              <code>new Date()</code> and arrow functions out of default parameters; resolve them in
              the body.
            </li>
            <li>
              Tailwind classes are literal strings. Never build a variant like{" "}
              <code>{"`${hover}:bg-muted`"}</code>; write{" "}
              <code>[@media(hover:hover)_and_(pointer:fine)]:</code> out in full.
            </li>
            <li>
              Files that use hooks start with <code>"use client"</code>. Radix comes from its
              subpaths, such as <code>radix-ui/popover</code>.
            </li>
            <li>A new subpath export re-exports exactly what the main index exports.</li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
