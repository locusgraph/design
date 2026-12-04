import {
  ActivityDay,
  ActivityEntry,
  ActivityHighlight,
  ActivityHighlights,
  ActivityPreview,
  ActivitySession,
  activityColors,
} from "@locusgraph/components";
import {
  BookOpen as DocsIcon,
  GithubLogo as GithubIcon,
  Graph as GraphIcon,
  Receipt as ReceiptIcon,
} from "@phosphor-icons/react/ssr";

function PreviewSketch() {
  return (
    <div className="flex size-full flex-col gap-1.5 p-3">
      <span className="h-1.5 w-1/3 rounded-pill bg-foreground/15" />
      <span className="h-1 w-3/4 rounded-pill bg-foreground/8" />
      <span className="h-1 w-2/3 rounded-pill bg-foreground/8" />
      <span className="mt-auto h-8 w-full rounded-sm bg-memory/10" />
    </div>
  );
}

function PastDays() {
  return (
    <>
      <ActivityDay date="Nov 30" year="2026">
        <ActivitySession title="Weekend reading" time="10 AM" color={activityColors.blush}>
          <ActivityEntry href="#graphs" title="Why knowledge graphs forget" />
          <ActivityEntry href="#decay" title="Memory decay in long-running agents" />
        </ActivitySession>
      </ActivityDay>
      <ActivityDay date="Dec 1" year="2026">
        <ActivitySession title="Memory design" time="11 AM - 1 PM" color={activityColors.peach}>
          <ActivityEntry
            href="#recall"
            title="How agents recall past runs"
            icon={<GraphIcon weight="bold" />}
          />
        </ActivitySession>
        <ActivitySession title="Pricing page" time="4 PM" color={activityColors.coral}>
          <ActivityEntry href="#plans" title="Plans and limits for teams" />
        </ActivitySession>
      </ActivityDay>
      <ActivityDay date="Dec 2" year="2026">
        <ActivitySession title="Spend review" time="2 PM - 4 PM" color={activityColors.amber}>
          <ActivityEntry href="#spend" title="Spend by key, last 30 days" />
          <ActivityEntry href="#alerts" title="Alerts that fired this week" />
        </ActivitySession>
      </ActivityDay>
    </>
  );
}

function Yesterday() {
  return (
    <ActivityDay date="Dec 3" year="2026">
      <ActivitySession title="Billing research" time="9 AM" color={activityColors.rose} defaultOpen>
        <ActivityEntry
          href="#invoices"
          title="Invoice history and receipts"
          icon={<ReceiptIcon weight="bold" />}
        >
          <ActivityHighlights>
            <ActivityHighlight>Quota resets on the first day of each month.</ActivityHighlight>
          </ActivityHighlights>
        </ActivityEntry>
        <ActivityEntry href="#usage" title="Usage by key" icon={<DocsIcon weight="bold" />}>
          <ActivityPreview>
            <PreviewSketch />
          </ActivityPreview>
        </ActivityEntry>
        <ActivityEntry
          href="#sdk"
          title="locusgraph/sdk: retry on 429"
          icon={<GithubIcon weight="bold" />}
        />
      </ActivitySession>
      <ActivitySession title="Key rotation" time="1 PM - 2 PM" color={activityColors.peach}>
        <ActivityEntry href="#keys" title="Rotate a key without downtime" />
      </ActivitySession>
      <ActivitySession title="Webhook retries" time="6 PM" color={activityColors.amber}>
        <ActivityEntry href="#webhooks" title="Retry schedule for failed deliveries" />
      </ActivitySession>
    </ActivityDay>
  );
}

export { PastDays, PreviewSketch, Yesterday };
