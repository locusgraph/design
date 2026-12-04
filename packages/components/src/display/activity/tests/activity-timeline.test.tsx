import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ActivityEntry, ActivityHighlight, ActivityHighlights } from "../activity-entry";
import { ActivitySession, activityColors } from "../activity-session";
import { ActivityDay, ActivityTimeline } from "../activity-timeline";

describe("ActivityTimeline", () => {
  it("renders days with their sessions and an open session's entries", () => {
    const html = renderToStaticMarkup(
      <ActivityTimeline aria-label="Agent activity">
        <ActivityDay date="Dec 3" year="2026">
          <ActivitySession
            title="Billing research"
            time="9 AM"
            color={activityColors.amber}
            defaultOpen
          >
            <ActivityEntry href="#usage" title="Usage by key">
              <ActivityHighlights>
                <ActivityHighlight>Quota resets on the first of the month.</ActivityHighlight>
              </ActivityHighlights>
            </ActivityEntry>
          </ActivitySession>
        </ActivityDay>
      </ActivityTimeline>
    );
    expect(html).toContain('data-slot="activity-timeline"');
    expect(html).toContain("Dec 3");
    expect(html).toContain(activityColors.amber);
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain("Usage by key");
    expect(html).toContain("<mark");
  });

  it("shows the empty mark on a day without sessions", () => {
    const html = renderToStaticMarkup(<ActivityDay date="Dec 4" empty="No runs yet" />);
    expect(html).toContain("No runs yet");
  });

  it("keeps a closed session's entries inert", () => {
    const html = renderToStaticMarkup(
      <ActivitySession title="Systems" time="6 PM">
        <ActivityEntry href="#flags" title="Flags register" />
      </ActivitySession>
    );
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("inert");
  });
});
