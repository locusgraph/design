import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../../guide-layout";

export const craftRulesSections: PageSection[] = [
  { id: "rule-gentle-and-gated", title: "Gentle and gated" },
  { id: "rule-gestures", title: "Gestures follow the finger" },
  { id: "rule-nothing-jumps", title: "Nothing jumps" },
  { id: "rule-worst-case", title: "Try the worst case" },
  { id: "rule-feel-check", title: "Check it by feel, then by numbers" },
];

export function CraftRules() {
  return (
    <>
      <GuideSection id="rule-gentle-and-gated" title="Gentle and gated">
        <Prose>
          <ul>
            <li>
              Every hover style sits inside <code>[@media(hover:hover)_and_(pointer:fine)]:</code>,
              so a tap never leaves a stuck state.
            </li>
            <li>
              Every animation ships with its reduced-motion version. Reduced means gentler, not
              none: keep fades and colour, and drop movement, scale and blur. Use{" "}
              <code>motion-reduce:</code> in classes and an override in the keyframes file.
            </li>
            <li>
              In JavaScript, check <code>prefers-reduced-motion</code> when the action runs, not
              once at load.
            </li>
            <li>
              Phones get native habits: no tap highlight flash, inputs at 16 px or more so the page
              doesn't zoom, and padding for the safe area under a notch.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-gestures" title="Gestures follow the finger">
        <Prose>
          <ul>
            <li>Dragging tracks the pointer 1:1 and captures it, so it never slips off.</li>
            <li>
              A quick flick is enough: dismiss when the distance passes the threshold or the speed
              passes about 0.11 px per millisecond.
            </li>
            <li>
              Past an edge, add friction that grows with the distance, instead of a hard stop.
            </li>
            <li>Ignore a second finger once a drag has started.</li>
            <li>
              Set the transform on the dragged element itself, never through a variable on its
              parent.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-nothing-jumps" title="Nothing jumps">
        <Prose>
          <ul>
            <li>
              A button keeps its width when its content changes. Stack the idle and done states in
              one grid cell, so "Copy" and "Copied" never reflow the row.
            </li>
            <li>
              Hide and reveal with opacity, not <code>display</code>, when the space must stay
              reserved, such as a timestamp that gives way to row actions.
            </li>
            <li>
              Popups never resize the page. Measure their layout height, not their transformed size,
              and reserve room in demos for the open state.
            </li>
            <li>
              Size scrolling lists with what the screen has left, such as{" "}
              <code>--radix-popover-content-available-height</code>, not with <code>dvh</code>{" "}
              guesses.
            </li>
            <li>Images and embeds keep an aspect ratio so content below them stays still.</li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-worst-case" title="Try the worst case">
        <Prose>
          <p>Every component gets demo data that tries to break it:</p>
          <ul>
            <li>Very long names and unbroken emails or URLs, and one-letter names.</li>
            <li>Zero items, one item and hundreds of items, and counts past 99.</li>
            <li>Missing optional fields: no avatar, no description, no action.</li>
            <li>Non-Latin text, right-to-left text and emoji.</li>
            <li>Narrow phones and very wide screens, in dark, light and Reading.</li>
          </ul>
          <p>
            Long text truncates or wraps on purpose, counts cap (9+), and missing parts fall back to
            something that still looks designed.
          </p>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-feel-check" title="Check it by feel, then by numbers">
        <Prose>
          <ul>
            <li>
              Open it in the browser. Play motion at a slower speed in the animation inspector, step
              through it frame by frame, and look again the next day.
            </li>
            <li>Confirm timing from computed styles while it runs, not from reading the code.</li>
            <li>
              Write reviews as one table with Before, After and Why columns, one row for each issue.
            </li>
            <li>
              Run <code>pnpm check</code> before a commit. Lint, types, tests, the registry and the
              compiler must all pass.
            </li>
            <li>Text passes WCAG AA on the page, on cards and on muted fills, in every theme.</li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
