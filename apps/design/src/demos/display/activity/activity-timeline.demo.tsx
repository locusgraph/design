import {
  ActivityDay,
  ActivityEntry,
  ActivityHighlight,
  ActivityHighlights,
  ActivitySession,
  ActivityTimeline,
  activityColors,
} from "@locusgraph/components";
import { formatProp } from "../../../registry/control-values";
import { defineDemo, select, toggle } from "../../../registry/define-demo";
import { PastDays, Yesterday } from "./activity-days";

const colors = Object.keys(activityColors) as (keyof typeof activityColors)[];
const startPoints = ["end", "start"] as const;

function Basic() {
  return (
    <ActivityTimeline aria-label="Browsing activity">
      <PastDays />
      <Yesterday />
      <ActivityDay date="Dec 4" year="2026" />
    </ActivityTimeline>
  );
}

function Colors() {
  return (
    <ActivityTimeline aria-label="Session colours" className="h-[340px]">
      <ActivityDay date="Colours">
        {colors.map((color) => (
          <ActivitySession
            key={color}
            title={color[0].toUpperCase() + color.slice(1)}
            time={activityColors[color]}
            color={activityColors[color]}
          >
            <ActivityEntry href={`#${color}`} title="A page from this session" />
          </ActivitySession>
        ))}
      </ActivityDay>
    </ActivityTimeline>
  );
}

const basicCode = `<ActivityTimeline>
  <ActivityDay date="Dec 3" year="2026">
    <ActivitySession title="Billing research" time="9 AM" color={activityColors.rose} defaultOpen>
      <ActivityEntry href="/invoices" title="Invoice history and receipts">
        <ActivityHighlights>
          <ActivityHighlight>Quota resets on the first day of each month.</ActivityHighlight>
        </ActivityHighlights>
      </ActivityEntry>
      <ActivityEntry href="/usage" title="Usage by key">
        <ActivityPreview><img src="/usage.png" alt="" /></ActivityPreview>
      </ActivityEntry>
    </ActivitySession>
  </ActivityDay>
  <ActivityDay date="Dec 4" year="2026" />
</ActivityTimeline>`;

export default defineDemo({
  title: "Activity Timeline",
  isNew: true,
  description:
    "Days side by side, today centred on the right. Each day lists its sessions; a session opens in place to show the pages it touched, the lines kept from them and a preview.",
  controls: {
    color: select(colors),
    open: toggle(true),
    startAt: select(startPoints),
  },
  playground: ({ color, open, startAt }) => (
    <ActivityTimeline key={`${open}-${startAt}`} startAt={startAt}>
      <ActivityDay date="Dec 2" year="2026">
        <ActivitySession title="Spend review" time="2 PM - 4 PM" color={activityColors.amber}>
          <ActivityEntry href="#spend" title="Spend by key, last 30 days" />
        </ActivitySession>
      </ActivityDay>
      <ActivityDay date="Dec 3" year="2026">
        <ActivitySession
          title="Billing research"
          time="9 AM"
          color={activityColors[color]}
          defaultOpen={open}
        >
          <ActivityEntry href="#plans" title="Plans and limits for teams">
            <ActivityHighlights>
              <ActivityHighlight>Quota resets on the first day of each month.</ActivityHighlight>
            </ActivityHighlights>
          </ActivityEntry>
          <ActivityEntry href="#keys" title="Rotate a key without downtime" />
        </ActivitySession>
      </ActivityDay>
      <ActivityDay date="Dec 4" year="2026" />
    </ActivityTimeline>
  ),
  code: ({ color, open, startAt }) =>
    `<ActivityTimeline${formatProp("startAt", startAt, "end")}>\n  <ActivityDay date="Dec 3" year="2026">\n    <ActivitySession title="Billing research" time="9 AM" color={activityColors.${color}}${open ? " defaultOpen" : ""}>\n      <ActivityEntry href="/plans" title="Plans and limits for teams">\n        <ActivityHighlights>\n          <ActivityHighlight>Quota resets on the first day of each month.</ActivityHighlight>\n        </ActivityHighlights>\n      </ActivityEntry>\n    </ActivitySession>\n  </ActivityDay>\n  <ActivityDay date="Dec 4" year="2026" />\n</ActivityTimeline>`,
  props: [
    { name: "ActivityTimeline.startAt", type: "start | end", defaultValue: "end" },
    { name: "ActivityDay.date", type: "ReactNode" },
    { name: "ActivityDay.year", type: "ReactNode" },
    { name: "ActivityDay.empty", type: "ReactNode", defaultValue: "a sprout" },
    { name: "ActivitySession.title", type: "ReactNode" },
    { name: "ActivitySession.time", type: "ReactNode" },
    { name: "ActivitySession.color", type: "string", defaultValue: "activityColors.rose" },
    { name: "ActivitySession.defaultOpen", type: "boolean", defaultValue: "false" },
    { name: "ActivityEntry.title", type: "ReactNode" },
    { name: "ActivityEntry.icon", type: "ReactNode", defaultValue: "a globe" },
  ],
  examples: {
    Basic: {
      description:
        "Five days, today centred on the right and empty, so it shows a sprout. Scroll left to go back. Yesterday's first session is open.",
      component: Basic,
      code: basicCode,
    },
    Colors: {
      description: "Five pastel colours, one per session. The flower and the bar take it.",
      component: Colors,
    },
  },
  composition: {
    name: "ActivityTimeline",
    children: [
      {
        name: "ActivityDay",
        children: [
          {
            name: "ActivitySession",
            children: [
              {
                name: "ActivityEntry",
                children: [
                  { name: "ActivityHighlights", children: [{ name: "ActivityHighlight" }] },
                  { name: "ActivityPreview" },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
});
