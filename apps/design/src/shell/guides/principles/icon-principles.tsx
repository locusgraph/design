import type { PageSection } from "@locusgraph/components";
import { GuideSection, Prose } from "../guide-layout";

export const iconPrinciplesSections: PageSection[] = [
  { id: "icons-act-out-their-meaning", title: "Icons act out their meaning" },
  { id: "hover-press-result", title: "Hover hints, press confirms, the result answers" },
  { id: "story-matches-the-stakes", title: "The story matches the stakes" },
  { id: "in-a-group-one-icon-moves", title: "In a group, one icon moves" },
  { id: "draw-icons-to-move", title: "Draw icons that need to move" },
];

export function IconPrinciples() {
  return (
    <>
      <GuideSection id="icons-act-out-their-meaning" title="Icons act out their meaning">
        <Prose>
          <p>
            An icon's motion comes from two things: the object it draws and what the action does to
            that object. Ask what would happen to the real thing, then do the smallest version of
            it.
          </p>
          <ul>
            <li>Plus turns a quarter as the add starts, then becomes a check.</li>
            <li>
              Trash opens its lid on the hinge, a sheet drops in, the bin turns red and settles with
              a small shake.
            </li>
            <li>Copy, save and download swap their glyph for a check.</li>
            <li>A chevron turns to point where the content went, or dips toward what it opens.</li>
            <li>A trailing arrow leans 2 px toward where the link goes.</li>
            <li>A clock's hand follows how much of the article you have read.</li>
            <li>Sun, moon and book swap out and in, the way every state swaps.</li>
          </ul>
          <p>An icon whose object does nothing in the real world only grows a little on hover.</p>
        </Prose>
      </GuideSection>
      <GuideSection id="hover-press-result" title="Hover hints, press confirms, the result answers">
        <Prose>
          <p>Each action has up to three beats, and each beat says something different.</p>
          <ol>
            <li>
              Hover previews the action with one small part of it: the plus turns a quarter, the
              bin's lid lifts 12°, the arrow leans. It promises what a click will do.
            </li>
            <li>
              Press confirms it was heard: the glyph dips to 90% inside a button that dips to 97%,
              on the same curve.
            </li>
            <li>
              The result answers in the same place: the full story for the action, then the swap to
              its done state, with a status line for screen readers.
            </li>
          </ol>
        </Prose>
      </GuideSection>
      <GuideSection id="story-matches-the-stakes" title="The story matches the stakes">
        <Prose>
          <ul>
            <li>
              Things done many times a day, like copy, get only the swap: out to 50%, then the check
              in, 150 ms each.
            </li>
            <li>
              Adding something shows its progress ("Adding…" with a spinner), then the check with a
              single green ring that spreads 6 px and fades.
            </li>
            <li>
              Removing something is rare and hard to undo, so it earns a longer sequence (950 ms)
              that shows exactly what happened. Red arrives only at the end, once it is done.
            </li>
            <li>Keyboard actions skip the story and show the result at once.</li>
            <li>Reduced motion keeps the colour and the swap, and drops the movement.</li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="in-a-group-one-icon-moves" title="In a group, one icon moves">
        <Prose>
          <ul>
            <li>
              In toolbars, button groups and rows of actions, only the icon under the pointer moves.
              Its neighbours stay still, so the group never ripples.
            </li>
            <li>
              With an icon and a label, the label stays put and only the glyph moves. A leading icon
              grows 8%; a trailing arrow leans instead.
            </li>
            <li>An icon-only button grows its glyph 12%, because the icon is the whole target.</li>
            <li>Spinners keep spinning and never take hover motion.</li>
            <li>
              The glyph's motion sits on top of the button's own, on the same curve, so the two read
              as one.
            </li>
          </ul>
        </Prose>
      </GuideSection>
      <GuideSection id="draw-icons-to-move" title="Draw icons that need to move">
        <Prose>
          <p>
            When an icon has to act, draw it from parts instead of using the flat glyph: a separate
            lid, sheet and ribs for the bin, and a separate hand for the clock. Match Phosphor's
            bold stroke so it sits with the rest of the set.
          </p>
          <ul>
            <li>Pivot each part where the real one would, such as the lid on its right hinge.</li>
            <li>Move parts with transform and opacity, and change colour only for meaning.</li>
            <li>
              For a stock icon, name its motion with <code>data-icon-motion</code>:{" "}
              <code>disclose</code> for chevrons that open something, <code>turn</code> for refresh
              and rotate, and <code>lean-left</code>, <code>lean-right</code>, <code>lean-up</code>{" "}
              or <code>lean-down</code> for arrows.
            </li>
            <li>Before adding motion, answer these four questions in order:</li>
          </ul>
          <ol>
            <li>What does the icon draw?</li>
            <li>What does this action do to that object?</li>
            <li>How often will people do it?</li>
            <li>Which beat is it for: hover, press or result?</li>
          </ol>
        </Prose>
      </GuideSection>
    </>
  );
}
