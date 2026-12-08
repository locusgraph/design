import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../../../guide-layout";

export const spaceAndTextRulesSections: PageSection[] = [
  { id: "rule-too-much-space", title: "Start with too much space" },
  { id: "rule-widths", title: "Take only the width you need" },
  { id: "rule-groups", title: "More space around a group than inside it" },
  { id: "rule-reading-text", title: "Text people read" },
];

export function SpaceAndTextRules() {
  return (
    <>
      <GuideSection id="rule-too-much-space" title="Start with too much space">
        <Prose>
          <ul>
            <li>
              Give a new part more room than it seems to need, then take space away. Space added
              until something stops looking cramped is only ever just enough.
            </li>
            <li>
              Dense is a choice, not a default. Tables, logs and dashboards may pack tight; say so
              in the demo, and keep the steps from the spacing scale.
            </li>
            <li>
              Neighbouring steps on a scale differ by about a quarter or more. That is why the
              spacing steps grow wider as they get larger, and why 120 against 125 px is never a
              question.
            </li>
            <li>
              Don't scale everything together. Big things shrink faster on small screens than small
              things, and a large button gets more generous padding, not the same padding zoomed.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-widths" title="Take only the width you need">
        <Prose>
          <ul>
            <li>
              If a form needs 600 px, it gets 600 px. Nothing has to be full width because the
              header is.
            </li>
            <li>
              Sidebars and panels with known content get a fixed width; the main area flexes. Use
              percentages only for things that should really scale.
            </li>
            <li>
              Give a part a <code>max-w-*</code> and let it shrink only when the screen is narrower,
              instead of a column count that makes it narrower on larger screens.
            </li>
            <li>
              Design the narrow layout first, around 400 px, then widen it and fix only what felt
              cramped.
            </li>
            <li>
              When a narrow part looks lost on a wide screen, split it into columns, such as
              settings with the explanation beside the fields, instead of stretching it.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-groups" title="More space around a group than inside it">
        <Prose>
          <ul>
            <li>
              Without a line or a fill, space alone says what belongs together. The gap between
              groups is always larger than the gap within them.
            </li>
            <li>
              A field's label sits closer to its input than to the field above. A heading sits
              closer to its paragraph than to the one before it. List items are parted by more than
              their own line height.
            </li>
            <li>
              The same holds sideways: a toolbar's related buttons sit at <code>gap-1</code> or{" "}
              <code>gap-2</code>, and groups of them at <code>gap-4</code> or more.
            </li>
            <li>
              Before you add a border to part two things, try more space, then a different fill. A
              border on top of a fill change is usually one too many.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-reading-text" title="Text people read">
        <Prose>
          <ul>
            <li>
              Lines hold 45 to 75 characters. Prose stops at 65ch, even when images or code beside
              it run wider.
            </li>
            <li>
              Line height falls as size rises. Small and body text sit loose (1.65); display
              headings run close to 1. Wide columns need a taller line height than narrow ones.
            </li>
            <li>
              Text of different sizes on one row aligns on the baseline (<code>items-baseline</code>
              ), not the centre: a title and its meta, a value and its unit.
            </li>
            <li>
              Left-align anything over two or three lines. If a block you want centred is too long,
              shorten the words before you change the alignment.
            </li>
            <li>
              Numbers in a table align right and use <code>tabular-nums</code>, so they can be
              compared at a glance.
            </li>
            <li>
              Leave tracking to the typeface, except two cases: display headings tighten (about
              −0.025em), and text set in capitals, such as key hints, loosens by about 0.05em.
            </li>
            <li>Font sizes come from the scale in rem. Never size text with em; it compounds.</li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
