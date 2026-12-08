import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../../../guide-layout";
import { ColourAndDepthRules, colourAndDepthRulesSections } from "./colour-and-depth-rules";
import { HierarchyRules, hierarchyRulesSections } from "./hierarchy-rules";
import { SpaceAndTextRules, spaceAndTextRulesSections } from "./space-and-text-rules";

export const visualRulesSections: PageSection[] = [
  { id: "rule-hierarchy-space-colour", title: "Hierarchy, space and colour" },
  ...hierarchyRulesSections,
  ...spaceAndTextRulesSections,
  ...colourAndDepthRulesSections,
];

export function VisualRules() {
  return (
    <>
      <GuideSection id="rule-hierarchy-space-colour" title="Hierarchy, space and colour">
        <Prose>
          <p>
            How a screen earns its look before any decoration: what leads, how space groups things,
            how text reads and where colour and depth come from. Each rule keeps the kit square,
            ruled and quiet.
          </p>
        </Prose>
      </GuideSection>
      <HierarchyRules />
      <SpaceAndTextRules />
      <ColourAndDepthRules />
    </>
  );
}
