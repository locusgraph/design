import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../../guide-layout";

export const motionRulesSections: PageSection[] = [
  { id: "rule-decide-before-moving", title: "Decide before anything moves" },
  { id: "rule-curves-and-durations", title: "Curves and durations" },
  { id: "rule-what-to-animate", title: "What to animate" },
  { id: "rule-interruption-and-exit", title: "Interruption and exit" },
  { id: "rule-choreography", title: "Several things moving at once" },
  { id: "rule-never-ship", title: "Never ship" },
];

export function MotionRules() {
  return (
    <>
      <GuideSection id="rule-decide-before-moving" title="Decide before anything moves">
        <Prose>
          <p>
            These rules come from Emil Kowalski's design engineering. Answer two questions, in
            order, before you write a curve.
          </p>
          <ol>
            <li>
              <strong>How often is it seen?</strong> A hundred times a day or more (keyboard
              shortcuts, the command menu): no motion at all. Tens of times (hover, list
              navigation): fast and barely there, or nothing. Occasional (popovers, dialogs,
              toasts): standard motion. Rare (success, onboarding, deleting): this is where the
              delight goes.
            </li>
            <li>
              <strong>What is it for?</strong> Name it in one word: feedback, spatial consistency,
              state, preventing a jump, explanation or delight. If you can't, don't animate it.
            </li>
          </ol>
          <p>
            Anything started from the keyboard happens at once, with no animation. Data people are
            reading never moves for style.
          </p>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-curves-and-durations" title="Curves and durations">
        <Prose>
          <ul>
            <li>
              <code>ease-locus-out</code>, <code>cubic-bezier(0.23, 1, 0.32, 1)</code>, for anything
              entering, leaving or responding. It is the default.
            </li>
            <li>
              <code>ease-locus-in-out</code>, <code>cubic-bezier(0.77, 0, 0.175, 1)</code>, for
              things moving across the screen.
            </li>
            <li>
              <code>ease-locus-drawer</code>, <code>cubic-bezier(0.32, 0.72, 0, 1)</code>, for
              sheets and drawers.
            </li>
            <li>
              Plain <code>ease</code> for colour changes, <code>linear</code> only for constant
              motion such as a progress bar or a hold-to-confirm fill.
            </li>
            <li>
              Never <code>ease-in</code> on interface motion: it delays the moment people are
              watching. Never invent a curve; use a token, or take one from easing.dev. Tailwind's
              own <code>ease-out</code> is left to the app.
            </li>
            <li>
              Durations: press 100 to 160 ms, tooltips 125 to 200 ms, menus and selects 150 to 250
              ms, dialogs and drawers 200 to 500 ms. Interface motion stays under 300 ms. Only
              sheets, toasts and rare stories, such as archiving at 560 ms, run longer.
            </li>
            <li>Exits are faster than entries: a menu opens in 150 ms and closes in 100 ms.</li>
            <li>
              Springs are for gestures and things that should feel alive. Use{" "}
              <code>{'{ type: "spring", duration: 0.5, bounce: 0.2 }'}</code> and keep bounce
              between 0.1 and 0.3. Most interface motion has no bounce.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-what-to-animate" title="What to animate">
        <Prose>
          <ul>
            <li>
              Animate <code>transform</code> and <code>opacity</code>. They run on the GPU.{" "}
              <code>clip-path</code> is the one other property worth animating. Height is allowed
              only for accordions and collapsing rows, through <code>grid-template-rows</code>.
            </li>
            <li>
              Never <code>transition-all</code>. Name each property:{" "}
              <code>transition-[color,background-color,scale]</code>.
            </li>
            <li>
              Nothing grows from zero. Overlays start at 95% with opacity 0, swapped glyphs at 50%,
              popping badges at 60%.
            </li>
            <li>
              Popovers and menus grow from their trigger with the Radix{" "}
              <code>--radix-*-content-transform-origin</code> variable. Dialogs stay centred.
            </li>
            <li>
              Move by percentages, such as <code>translateY(100%)</code>, so motion fits any size.
            </li>
            <li>
              In SVG, set <code>transform-box: view-box</code> and put the origin on the real hinge,
              as the lid of the archive box does.
            </li>
            <li>
              Use a 2 px blur to hide a crossfade that shows two objects at once. Never blur more
              than 20 px.
            </li>
            <li>
              Don't drive children's transforms from a CSS variable on the parent; it restyles every
              child.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-interruption-and-exit" title="Interruption and exit">
        <Prose>
          <ul>
            <li>
              Anything people can trigger twice in a second, such as toggles, swaps and hovers, uses
              transitions. A transition picks up from where it is; a keyframe restarts.
            </li>
            <li>
              Keyframes are for one-off stories started by a state attribute, such as{" "}
              <code>data-archiving</code> or <code>data-ring</code>, that play once and hand off.
            </li>
            <li>
              Hand-offs wait for the story, then call the callback. Keep the timer in an effect,
              clear it on unmount, and skip the wait under reduced motion.
            </li>
            <li>
              Things leave the way they came. A toast that rises in from the bottom leaves through
              the bottom.
            </li>
            <li>
              Deliberate actions are slow; the system's answer is fast. Hold-to-confirm fills over 2
              s on <code>linear</code> and snaps back in 200 ms on ease-out.
            </li>
            <li>
              New content enters with <code>starting:</code> (<code>@starting-style</code>), not
              with an effect that sets a mounted flag.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-choreography" title="Several things moving at once">
        <Prose>
          <ul>
            <li>
              The container leads and its content follows 40 to 120 ms behind, rising 4 px out of a
              2 px blur.
            </li>
            <li>
              Lists stagger 30 to 80 ms per item and never all at once. Long lists stagger only the
              first few rows.
            </li>
            <li>
              A row that leaves fades, then collapses its height to zero, and its neighbours close
              the gap. The callback runs when the collapse ends, about 220 ms.
            </li>
            <li>
              In a group of icons, only the one you used moves. A surface that reveals actions stays
              open while the action plays.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="rule-never-ship" title="Never ship">
        <Prose>
          <ul>
            <li>
              <code>transition-all</code>, <code>scale(0)</code> or <code>ease-in</code> on
              interface motion.
            </li>
            <li>Motion on a keyboard shortcut or on an action done a hundred times a day.</li>
            <li>Interface motion over 300 ms without a reason.</li>
            <li>A trigger-anchored popover that scales from the centre.</li>
            <li>Keyframes on toasts, toggles or anything triggered rapidly.</li>
            <li>Animating width, height, margin, padding, top or left.</li>
            <li>
              Hover motion outside <code>(hover: hover) and (pointer: fine)</code>, or motion with
              no reduced-motion version.
            </li>
          </ul>
        </Prose>
      </GuideSection>
    </>
  );
}
