import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../../../guide-layout";

export const hierarchyRulesSections: PageSection[] = [
  { id: "rule-feature-first", title: "Start with a feature, in grey" },
  { id: "rule-hierarchy", title: "Hierarchy before decoration" },
  { id: "rule-labels-last", title: "Labels are a last resort" },
  { id: "rule-action-pyramid", title: "Actions form a pyramid" },
];

export function HierarchyRules() {
  return (
    <>
      <GuideSection id="rule-feature-first" title="Start with a feature, in grey">
        <Prose>
          <ul>
            <li>
              Design the feature, not the shell. A search needs its fields and a button; the nav,
              the sidebar and the page frame come after a few features show what they must hold.
            </li>
            <li>
              Lay it out in grey first. When space, contrast and size have to do all the work, the
              hierarchy comes out strong, and colour then only adds meaning.
            </li>
            <li>
              Build the smallest version that works, use it, then design the next part. Problems are
              easier to see in a working screen than to imagine in a mockup.
            </li>
            <li>
              Don't show what isn't built. A slot for attachments that may never ship blocks the
              comments that could ship today.
            </li>
            <li>
              Pick from the scales, never by pixel. If you're torn between two values, try the steps
              on either side: the wrong ones look plainly wrong, and the one left is the answer.
              Decide a value once, then make it a token.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-hierarchy" title="Hierarchy before decoration">
        <Prose>
          <p>
            What makes a screen look designed is that not everything is equally loud. Decide what
            matters most, second and third, and show it with weight and tone before size.
          </p>
          <ul>
            <li>
              Size isn't the only lever. A heavier weight at a modest size, or a softer tone instead
              of a tiny size, keeps text readable and still ranks it. Use the three tones:{" "}
              <code>foreground</code> first, <code>muted-foreground</code> second,{" "}
              <code>faint</code> third.
            </li>
            <li>
              Within one block, use two weights: 400 for text and 500 or 600 for what leads. Never
              go under 400 to make something quieter; use a softer tone instead.
            </li>
            <li>
              To make one thing stand out, quiet what competes with it. Give inactive nav items{" "}
              <code>muted-foreground</code> instead of adding colour to the active one, and let a
              sidebar sit on the page without a fill of its own.
            </li>
            <li>
              Style for the screen, not the tag. A page title can be an <code>h1</code> and still be
              small; section titles in apps often act as labels and should be quieter than their
              content.
            </li>
            <li>
              Balance weight with contrast. An icon beside a label is heavier than the text, so give
              it <code>muted-foreground</code> and let the label keep <code>foreground</code>. A
              hairline that is too faint gets 2 px, not a darker colour.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-labels-last" title="Labels are a last resort">
        <Prose>
          <ul>
            <li>
              Most data explains itself by its format or its place: an email, a price, a team name
              under a person. Drop the label and give the value the emphasis.
            </li>
            <li>
              When a value needs words, join them: "12 left", "3 members", "Saved 2 min ago", not
              "Stock: 12" or "Members: 3".
            </li>
            <li>
              Where labels are needed, as on a dashboard of numbers, they support the value:
              smaller, <code>muted-foreground</code> or <code>locus-eyebrow</code>, with the value
              in <code>foreground</code>.
            </li>
            <li>
              On spec sheets and settings, people scan for the label, so it leads and the value
              steps down a single tone, no more.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-action-pyramid" title="Actions form a pyramid">
        <Prose>
          <ul>
            <li>
              One primary action, solid. A few secondary actions, outline. The rare ones, ghost or a
              quiet link. Rank them by how often they're used, not by what they do.
            </li>
            <li>
              Destructive doesn't mean loud. On the page, Delete is a secondary or ghost button. The
              confirmation that follows is where it becomes the one red, primary action.
            </li>
            <li>
              Not every link needs colour. In a screen where most things are links, show them with
              weight or <code>foreground</code>, and keep the interactive blue and underline for
              links inside running text and for hover.
            </li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
