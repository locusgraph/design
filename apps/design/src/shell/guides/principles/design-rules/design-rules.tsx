import type { PageSection } from "@locusgraph/components";
import { DocLink, GuideSection, Prose } from "../../guide-layout";
import { ComponentRules, componentRulesSections } from "./component-rules";
import { CraftRules, craftRulesSections } from "./craft-rules";
import { LayoutRules, layoutRulesSections } from "./layout-rules";
import { MotionRules, motionRulesSections } from "./motion-rules";
import { VisualRules, visualRulesSections } from "./visual-rules/visual-rules";

export const designRulesSections: PageSection[] = [
  { id: "design-rules-from-exportpng", title: "Design rules from @exportpng" },
  ...layoutRulesSections,
  ...componentRulesSections,
  ...motionRulesSections,
  ...craftRulesSections,
  ...visualRulesSections,
];

export function DesignRules() {
  return (
    <>
      <GuideSection id="design-rules-from-exportpng" title="Design rules from @exportpng">
        <Prose>
          <p>
            Written by{" "}
            <a href="https://github.com/exportpng" target="_blank" rel="noreferrer">
              @exportpng
            </a>
            . The working rules behind every Locus component, so anyone, person or agent, builds in
            the same way. They collect the layout, grid, spacing and component patterns used across
            the kit, the hierarchy, space and colour rules behind them, and Emil Kowalski's design
            engineering and animation rules as we apply them. Where they repeat a principle above,
            they add the exact numbers.
          </p>
          <p>
            Read them before building something new, and check your work against them before review.{" "}
            <DocLink href="/editor/wiki/wiki">Wiki</DocLink>,{" "}
            <DocLink href="/feedback/notification/notification">Notification</DocLink> and{" "}
            <DocLink href="/display/activity/activity-timeline">Activity Timeline</DocLink> are
            worked examples.
          </p>
        </Prose>
      </GuideSection>
      <LayoutRules />
      <ComponentRules />
      <MotionRules />
      <CraftRules />
      <VisualRules />
    </>
  );
}
