import type { PageSection } from "@locusgraph/components";
import { DocLink, GuideSection, Prose } from "../guide-layout";

export const morphPrinciplesSections: PageSection[] = [
  { id: "keys-that-grow", title: "Keys that grow in place" },
  { id: "states-in-one-place", title: "States in one place" },
  { id: "things-travel", title: "Things travel to where they collect" },
];

export function MorphPrinciples() {
  return (
    <>
      <GuideSection id="keys-that-grow" title="Keys that grow in place">
        <Prose>
          <p>
            An exception, kept for short tasks people start on purpose: adding to a bag, inviting
            someone, starting a focus session, making a group. One key opens into the controls for
            the task, and folds back when it is done. Menus, shortcuts and anything opened many
            times an hour stay plain. See{" "}
            <DocLink href="/action/morph/quantity-stepper">Quantity Stepper</DocLink>,{" "}
            <DocLink href="/form/advanced/invite-field">Invite Field</DocLink>,{" "}
            <DocLink href="/action/morph/focus-timer">Focus Timer</DocLink> and{" "}
            <DocLink href="/action/morph/create-group">Create Group</DocLink>.
          </p>
          <ul>
            <li>
              The key never vanishes. It becomes the first cell or the header, and the new keys grow
              out beside it from 50%, out of a 4 px blur, in 280 ms. Keys further along follow 60 ms
              behind.
            </li>
            <li>
              Widths come from measuring the label, never from animating to auto. The tray grows
              with them, so nothing jumps around it.
            </li>
            <li>
              The tray keeps the pill's shape: its radius is half the key's height plus its padding.
              This is the one container with a radius and a shadow, because it is still the key.
            </li>
            <li>
              A tray that becomes a small form, like Create Group, behaves like a sheet: width and
              height move together on the drawer curve in 380 ms, the step that leaves fades under
              the one that arrives, and the footer rides the bottom edge.
            </li>
            <li>
              Pill selects open out of their trigger the same way, in 240 ms; their items are there
              at once.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="states-in-one-place" title="States in one place">
        <Prose>
          <ul>
            <li>
              Words that change roll in the direction of the change: up when a count grows, down
              when it shrinks. The old word leaves in 150 ms, the new one arrives in 220 ms.
            </li>
            <li>
              Numbers you change roll. Numbers that tick do not: a clock rolls its minutes, while
              its seconds change in place.
            </li>
            <li>
              Working shows a spinner, sets <code>aria-busy</code> and stops the press. Done swaps
              in a check with no colour and holds for 2 s, or about a second when the key folds away
              after it. Failure is a red glyph and word, with retry growing out beside it.
            </li>
            <li>
              The key that would remove the last item swaps its minus for a red trash glyph, so
              emptying is never a surprise.
            </li>
            <li>
              A wrong entry nudges the field side to side instead of sending. It is the only shake
              in the kit.
            </li>
            <li>
              Focus follows the step: opening moves to the first choice, a new step to its field,
              and closing returns to the key. Nothing takes focus when the page loads. Escape
              cancels, and Enter moves on.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="things-travel" title="Things travel to where they collect">
        <Prose>
          <p>
            When you pick something into a set, it flies from where you picked it to where the set
            is shown, on the drawer curve in 380 ms, and the faces already there slide aside. Taking
            it out sends it back to where it came from, faster, in 280 ms. A new invitee joins the
            front of the stack the same way. With reduced motion it simply appears.
          </p>
          <p>
            Charts follow the same idea. In a{" "}
            <DocLink href="/display/chart/cell-treemap">Cell Treemap</DocLink> the cells light up
            from the bottom once, when the data arrives. When a value shrinks, its cells switch off
            where they stand and the tiles slide to their new places on the drawer curve, so you see
            where the space went. Only empty space moves at rest, a slow twinkle that stops
            offscreen and with reduced motion.
          </p>
        </Prose>
      </GuideSection>
    </>
  );
}
