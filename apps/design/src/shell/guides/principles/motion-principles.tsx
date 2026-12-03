import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../guide-layout";

export const motionPrinciplesSections: PageSection[] = [
  { id: "motion-earns-its-place", title: "Motion earns its place" },
  { id: "answer-in-place", title: "Answer in place" },
  { id: "one-curve-kept-short", title: "One curve, kept short" },
  { id: "content-follows-its-parent", title: "Content follows its parent" },
  { id: "hover-is-a-whisper", title: "Hover is a whisper" },
  { id: "gentler-never-broken", title: "Gentler, never broken" },
];

export function MotionPrinciples() {
  return (
    <>
      <GuideSection id="motion-earns-its-place" title="Motion earns its place">
        <Prose>
          <p>
            Before anything moves, ask how often people will see it and what the motion explains.
          </p>
          <ul>
            <li>
              Keyboard shortcuts, the command menu and menu items never animate. They appear at
              once.
            </li>
            <li>
              Things done tens of times a day, like hovering or switching pages, move just enough to
              stop a jump.
            </li>
            <li>Overlays get standard motion.</li>
            <li>
              Longer, expressive moments are kept for rare or destructive actions, such as removing
              a member.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="answer-in-place" title="Answer in place">
        <Prose>
          <p>
            The control you used shows the result. Copy, save and download swap their glyph for a
            check:
          </p>
          <ol>
            <li>The old glyph shrinks to 50% and fades out in 150 ms.</li>
            <li>The check grows in from 50% in 150 ms. The two never overlap.</li>
            <li>It holds for 2 s, then swaps back.</li>
          </ol>
          <ul>
            <li>The button keeps its width.</li>
            <li>Success has no colour; red is kept for failure.</li>
            <li>Screen readers hear a status line.</li>
            <li>Toasts are only for things that finish away from the pointer.</li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="one-curve-kept-short" title="One curve, kept short">
        <Prose>
          <ul>
            <li>
              Anything entering, leaving or responding eases out on{" "}
              <code>cubic-bezier(0.23, 1, 0.32, 1)</code>. Things moving across the screen use the
              in-out curve, and sheets use the drawer curve.
            </li>
            <li>
              Motion stays under 300 ms. Only sheets, drawers and rare destructive sequences run
              longer.
            </li>
            <li>
              Nothing grows from zero: overlays start at 95%, and swapped glyphs at 50%. Anything
              you press dips to 97%.
            </li>
            <li>Popovers and menus grow out of their trigger. Dialogs stay centred.</li>
            <li>
              Anything people can click twice uses transitions, so a second click picks up from
              where the motion is instead of restarting it.
            </li>
            <li>The first tooltip waits 400 ms. Once one is open, the next opens at once.</li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="content-follows-its-parent" title="Content follows its parent">
        <Prose>
          <p>
            A container leads, and its content follows 40 to 120 ms behind, rising 4 px out of a 2
            px blur.
          </p>
          <p>
            Switching pages moves only the page and its On this page column; the header and sidebar
            stay where they are. The old page leaves faster than the new one arrives. Previous and
            next slide in the direction you are going.
          </p>
        </Prose>
      </GuideSection>
      <GuideSection id="hover-is-a-whisper" title="Hover is a whisper">
        <Prose>
          <ul>
            <li>Hover changes colour, rings and shadows. Nothing you are reading moves.</li>
            <li>
              Every line draws in from the left and leaves through the right: link underlines,
              accordion labels and tab lines alike.
            </li>
            <li>Text links get the same band of light as buttons, passing through the letters.</li>
            <li>
              Glyphs in buttons grow 8% on hover (12% when the button is only an icon) and dip when
              pressed.
            </li>
            <li>
              In lists, the highlight arrives at once and fades over 180 ms, so keyboard steering
              never lags.
            </li>
            <li>
              Hover styles apply only to <code>(hover: hover) and (pointer: fine)</code>, so a tap
              never leaves a stuck state.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="gentler-never-broken" title="Gentler, never broken">
        <Prose>
          <p>
            Reduced motion means less motion, not none. Swaps become a plain crossfade, nothing
            slides, scales or blurs, and colour and state changes stay. Every theme, Reading
            included, uses the same motion; the palette does the calming.
          </p>
        </Prose>
      </GuideSection>
    </>
  );
}
