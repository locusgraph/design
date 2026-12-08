import type { PageSection } from "@locusgraph/components";
import { DocLink, GuideSection, Prose } from "../../../guide-layout";

export const colourAndDepthRulesSections: PageSection[] = [
  { id: "rule-colour-shades", title: "Colour on a tinted fill" },
  { id: "rule-not-colour-alone", title: "Never colour alone" },
  { id: "rule-depth-without-shadows", title: "Depth without shadows" },
  { id: "rule-images", title: "Images and icons at their size" },
  { id: "rule-finishing", title: "Finishing, the Locus way" },
];

export function ColourAndDepthRules() {
  return (
    <>
      <GuideSection id="rule-colour-shades" title="Colour on a tinted fill">
        <Prose>
          <ul>
            <li>
              Shades are fixed in the palette, never made on the fly with a lighten function or an
              opacity. A new shade goes into the tokens, and only when none of the existing ones
              will do.
            </li>
            <li>
              Grey text on a coloured fill looks dead, and white text at reduced opacity looks
              disabled. Quiet text on a tint takes the tint's own hue, mixed toward the text colour:{" "}
              <code>color-mix(in oklab, var(--locus-warn) 80%, var(--locus-foreground))</code>.
            </li>
            <li>
              When a coloured fill would have to be very dark to pass contrast, flip it: dark
              coloured text on a light tint of the same hue. It keeps the meaning without grabbing
              the page.
            </li>
            <li>
              Light and dark ends of a hue lose saturation. When you add a pale tint or a deep text
              shade, raise its saturation, or turn the hue a little (under 20°) toward a brighter or
              darker neighbour, so it doesn't turn to grey or brown.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-not-colour-alone" title="Never colour alone">
        <Prose>
          <ul>
            <li>
              Colour supports what the design already says. Status is a dot and a word; a change is
              an arrow and a sign; a failure is a glyph and a sentence.
            </li>
            <li>
              In charts, tell series apart by lightness, line style or a direct label, not only by
              hue. Someone who can't tell red from green can still tell light from dark.
            </li>
            <li>
              Text passes WCAG AA: 4.5:1 under about 18 px, 3:1 above it, in every theme and on
              every fill.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-depth-without-shadows" title="Depth without shadows">
        <Prose>
          <ul>
            <li>
              Lighter feels closer. <code>bg-surface</code> sits lighter than the page in both
              themes, so a cell lifts without a shadow; a well or an input sits on{" "}
              <code>bg-muted</code> to feel set in.
            </li>
            <li>
              Choose the elevation, not the effect. Page, surface and floating are the only three
              levels. Floating surfaces get a hairline, and a press darkens a fill instead of
              removing a shadow.
            </li>
            <li>
              Pick parting tools in this order: space, then a fill change, then a Rule Grid line.
              Use one of them, not all three.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-images" title="Images and icons at their size">
        <Prose>
          <ul>
            <li>
              Icons are drawn for 16 to 24 px. Don't blow one up for a big empty state or a feature
              row; set it at its size inside a square <code>bg-muted</code> tile that fills the
              space.
            </li>
            <li>
              Don't shrink a full-screen shot until the text is 4 px. Take it at a narrow width,
              crop to the part that matters, or draw a simplified version with lines for text.
            </li>
            <li>
              Detail drawn for a large size turns to mush when shrunk. At 16 px a mark or
              illustration needs a simpler drawing made for that size.
            </li>
            <li>
              Uploaded images sit in a fixed frame with <code>object-cover</code>, and get an inner{" "}
              <code>ring-1 ring-inset</code> at low opacity so a white photo doesn't bleed into a
              white cell.
            </li>
            <li>
              Text on a photo needs steady contrast: a scrim over the image, or a lower-contrast
              image, never a hope that the light areas miss the words.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-finishing" title="Finishing, the Locus way">
        <Prose>
          <ul>
            <li>
              The empty state comes first, not last. It is the first screen most people see: one
              sentence, its own icon, one action, and no tabs or filters that have nothing to work
              on yet.
            </li>
            <li>
              Default parts can do more than the default look. A menu can have sections and a line
              of help; a table can join two columns into a name over its meta; an important choice
              can be a row of <DocLink href="/display/rule-grid/rule-grid">Rule Grid</DocLink> cells
              instead of a stack of radios.
            </li>
            <li>
              Lift what is already there before adding something new: icons for bullets, a quote set
              larger, a heavier weight on the link that matters.
            </li>
            <li>
              Some common finishing touches stay out of the kit because they break other principles
              here: colour accent borders and tinted backgrounds (colour means state), gradients and
              patterns (quiet by default), and cards with layered shadows or overlaps (square and
              ruled).
            </li>
            <li>
              Keep learning by rebuilding. When a screen you admire does something you wouldn't
              have, rebuild it without the inspector until yours matches, then note the trick here.
            </li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
