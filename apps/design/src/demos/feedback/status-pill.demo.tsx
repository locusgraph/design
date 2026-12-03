import { StatusPill } from "@locusgraph/components";
import { formatProp } from "../../registry/control-values";
import { defineDemo, select, text } from "../../registry/define-demo";
import {
  CustomIconExample,
  SizesExample,
  StatesExample,
  SyncExample,
} from "./status-pill/status-examples";

const statuses = ["idle", "working", "done", "error"] as const;
const sizes = ["default", "sm"] as const;

export default defineDemo({
  title: "Status Pill",
  isNew: true,
  description:
    "A pill that says what a background job is doing and changes in place: idle, working, done or failed. The width follows the label, the label rolls to the next one, the icon swaps, and done and failed fill with their colour. Press it to start the job.",
  controls: { status: select(statuses), label: text("Up to date"), size: select(sizes) },
  playground: ({ status, label, size }) => <StatusPill status={status} label={label} size={size} />,
  code: ({ status, label, size }) =>
    `<StatusPill${formatProp("status", status, "idle")} label="${label}"${formatProp("size", size, "default")} />`,
  props: [
    { name: "status", type: statuses.join(" | "), defaultValue: "idle" },
    { name: "label", type: "string" },
    { name: "icon", type: "ReactNode", defaultValue: "a cloud with a check" },
    { name: "size", type: sizes.join(" | "), defaultValue: "default" },
    { name: "action", type: "ReactNode" },
    { name: "...props", type: 'ComponentProps<"button">' },
  ],
  examples: {
    Sync: {
      description:
        "Press it to sync. It spins while working, answers with a check when done and settles back after two seconds. Every second run fails here so you can see the error, with a retry key that grows out beside it.",
      component: SyncExample,
      code: `<StatusPill\n  status={status}\n  label={labels[status]}\n  onClick={status === "idle" ? sync : undefined}\n  action={status === "error" ? <Button size="icon" aria-label="Retry sync" onClick={sync}><ArrowClockwiseIcon weight="bold" aria-hidden /></Button> : null}\n/>`,
    },
    States: {
      description:
        "Every state sits on the muted fill: success is a check with no colour, failure is a red glyph and word. Working disables the press.",
      component: StatesExample,
      code: `<StatusPill status="idle" label="Up to date" />\n<StatusPill status="working" label="Syncing" />\n<StatusPill status="done" label="Synced" />\n<StatusPill status="error" label="Sync failed" />\n<StatusPill status="idle" label="Offline" disabled />`,
    },
    Sizes: {
      description: "Small and default.",
      component: SizesExample,
      code: `<StatusPill size="sm" status="done" label="Deployed" />\n<StatusPill status="done" label="Deployed" />`,
    },
    CustomIcon: {
      description: "Pass icon to change the idle glyph; working, done and failed keep theirs.",
      component: CustomIconExample,
      code: `<StatusPill status={status} label={labels[status]} icon={<BranchIcon weight="bold" />} onClick={pull} />`,
    },
  },
});
