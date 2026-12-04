import type { PageSection } from "@locusgraph/components";
import { DocLink, GuideSection, Prose } from "../../guide-layout";

export const layoutRulesSections: PageSection[] = [
  { id: "rule-pages-and-columns", title: "Pages and columns" },
  { id: "rule-grids-are-ruled", title: "Grids are ruled" },
  { id: "rule-spacing", title: "Spacing on one step" },
  { id: "rule-sizing", title: "Controls share four heights" },
  { id: "rule-type-and-numbers", title: "Type and numbers" },
];

export function LayoutRules() {
  return (
    <>
      <GuideSection id="rule-pages-and-columns" title="Pages and columns">
        <Prose>
          <ul>
            <li>
              App pages sit in <code>AppShell</code>. Its body pads <code>px-6 pt-7 pb-8</code>, and{" "}
              <code>lg:px-8</code> from large screens up. Don't add a second page padding inside it.
            </li>
            <li>
              Reading pages are one centred column, <code>max-w-160</code> (40rem, close to Emil's
              644 px). Prose stops at 65ch. Hierarchy comes from weight and colour, not a second
              column.
            </li>
            <li>
              A page header holds the title and its actions on one row from <code>sm</code> up.
              Below that the actions stack under the title, so titles never wrap word by word.
            </li>
            <li>
              Full-height shells use <code>h-svh</code> or <code>dvh</code>, never{" "}
              <code>100vh</code>, which hides content under mobile browser bars.
            </li>
            <li>
              Sections are separated by space, not by boxes: <code>gap-12</code> between guide
              sections, <code>gap-4</code> from a heading to its content.
            </li>
            <li>
              Wide editors put sections two to a row only when each starts with its own heading, as
              Wiki columns do. Everything else stays one column.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-grids-are-ruled" title="Grids are ruled">
        <Prose>
          <ul>
            <li>
              Group with <DocLink href="/display/rule-grid/rule-grid">Rule Grid</DocLink>. It draws
              1 px rules with <code>gap-px p-px</code> and a ring on each cell, so lines meet edge
              to edge and never double up.
            </li>
            <li>
              Columns collapse by breakpoint: one on phones, two from <code>sm</code>, three or four
              from <code>lg</code>. Choose the count with the <code>columns</code> prop, not with
              your own grid classes.
            </li>
            <li>
              Cells pad <code>p-6</code> with <code>gap-2</code>. Headers and footers bleed to the
              cell edge with <code>-mx-6</code>, sit on a muted band and are at least{" "}
              <code>min-h-11</code> and <code>min-h-12</code> tall.
            </li>
            <li>
              No cards with shadows inside a grid. A cell gets a fill only on hover, when it is{" "}
              <code>interactive</code>.
            </li>
            <li>
              Every flex or grid child that holds text gets <code>min-w-0</code>, so long content
              truncates instead of pushing the layout wide.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-spacing" title="Spacing on one step">
        <Prose>
          <p>Spacing comes from Tailwind's 4 px scale. Each gap has one job:</p>
          <ul>
            <li>
              <code>gap-1</code> or <code>gap-1.5</code> for an icon and its label, and for tight
              clusters such as a badge beside a title.
            </li>
            <li>
              <code>gap-2</code> between items in a row, such as buttons in a toolbar. It is the
              default; reach for it first.
            </li>
            <li>
              <code>gap-3</code> or <code>gap-4</code> between groups inside one card or panel.
            </li>
            <li>
              <code>gap-6</code> between panels, <code>gap-12</code> between page sections.
            </li>
            <li>
              List rows pad <code>px-2 py-1.5</code>. Menus and popovers pad <code>p-1</code> around
              their rows, so the hover fill keeps a hairline from the edge.
            </li>
            <li>
              When a row needs room for a hover fill, pull it out with a negative margin of the same
              size as its padding. The text then stays where it was.
            </li>
            <li>
              Vertical rhythm follows the line height: one line between paragraphs, about two before
              a heading.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-sizing" title="Controls share four heights">
        <Prose>
          <ul>
            <li>
              Buttons, inputs, selects and toggles use the control tokens: <code>h-control-xs</code>{" "}
              24 px, <code>h-control-sm</code> 32 px, <code>h-control</code> 36 px and{" "}
              <code>h-control-lg</code> 40 px. Icon buttons use the matching{" "}
              <code>size-control-*</code>.
            </li>
            <li>
              Controls in one row are all the same size. Toolbars and row actions use{" "}
              <code>sm</code> or <code>xs</code>; forms use the default.
            </li>
            <li>
              Icons are <code>size-4</code> by default and <code>size-3</code> in extra-small
              controls. A button sets this itself, so don't size icons inside buttons.
            </li>
            <li>
              On touch screens rows and targets grow to 40 px with <code>pointer-coarse:</code>.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-type-and-numbers" title="Type and numbers">
        <Prose>
          <ul>
            <li>
              Two text tones do most of the work. Names and titles use <code>foreground</code>.
              Descriptions, verbs and dates use <code>muted-foreground</code>. Meta text uses{" "}
              <code>faint</code>.
            </li>
            <li>Weight steps are small: 400, 500 and 600. Nothing is bold enough to shout.</li>
            <li>
              Display headings track tight at about −0.025em. Body text keeps normal tracking and a
              loose 1.65 line height.
            </li>
            <li>
              Titles use <code>text-balance</code>. Numbers that change or line up, such as counts,
              prices and timers, use <code>tabular-nums</code>, so the text never jitters.
            </li>
            <li>
              Labels are sentence case. Small labels use <code>locus-eyebrow</code>.
            </li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
