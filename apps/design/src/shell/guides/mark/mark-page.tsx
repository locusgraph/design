import type { PageSection } from "@locusgraph/components";
import { GuideArticle, GuideCode, GuideSection, Prose } from "../guide-layout";
import { MarkGrounds, MarkSizes } from "./mark-grounds";
import { MarkStage, MarkStateList } from "./mark-stage";

export const markSections: PageSection[] = [
  { id: "the-mark", title: "The mark" },
  { id: "states", title: "States" },
  { id: "light-and-dark", title: "Light and dark" },
  { id: "sizes", title: "Sizes" },
  { id: "in-code", title: "In code" },
];

const usageCode = `import { LocusGraphMark, LocusGraphMotion } from "@locusgraph/brand";

<LocusGraphMark className="h-6 w-auto" />
<LocusGraphMotion state="processing" size={32} label="Working" />`;

export function MarkPage() {
  return (
    <GuideArticle
      title="The mark"
      lead="Rays that fan out from one place. Forty-one tapered strokes around an open S: the locus, and the graph that grows from it."
    >
      <GuideSection id="the-mark" title="The mark">
        <MarkStage />
        <Prose>
          <p>
            Every state is a formation the same 41 rays move into. Changing state morphs from
            wherever the rays are, so states can swap mid-motion without a jump. Tap the mark to
            play the intro again.
          </p>
        </Prose>
      </GuideSection>
      <GuideSection id="states" title="States">
        <MarkStateList />
      </GuideSection>
      <GuideSection id="light-and-dark" title="Light and dark">
        <Prose>
          <p>
            One colour, always the text colour, so it follows the theme. Download the still mark for
            either ground.
          </p>
        </Prose>
        <MarkGrounds />
      </GuideSection>
      <GuideSection id="sizes" title="Sizes">
        <MarkSizes />
      </GuideSection>
      <GuideSection id="in-code" title="In code">
        <Prose>
          <p>
            <code>LocusGraphMotion</code> pauses off screen and in a hidden tab, and shows each
            state&apos;s still frame under reduced motion. Pass a <code>label</code> when nothing
            else on screen says what it is doing.
          </p>
        </Prose>
        <GuideCode code={usageCode} language="tsx" />
      </GuideSection>
    </GuideArticle>
  );
}
