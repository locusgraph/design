import {
  KeysSkeleton,
  PlansSkeleton,
  TopUpSkeleton,
  UsageSkeleton,
  WalletSkeleton,
} from "@locusgraph/blocks";
import { defineDemo, select } from "../../registry/define-demo";

const blocks = ["usage", "wallet", "plans", "keys"] as const;

type Block = (typeof blocks)[number];

function renderBlock(block: Block) {
  const skeletons = {
    usage: <UsageSkeleton quotas={2} />,
    wallet: (
      <div className="grid gap-10 sm:grid-cols-2">
        <WalletSkeleton />
        <TopUpSkeleton />
      </div>
    ),
    plans: <PlansSkeleton plans={2} />,
    keys: (
      <div>
        <KeysSkeleton rows={3} actions />
      </div>
    ),
  };
  return <div className="w-full max-w-3xl">{skeletons[block]}</div>;
}

const blockCode = {
  usage: "<UsageSkeleton quotas={2} />",
  wallet:
    '<div className="grid gap-10 sm:grid-cols-2">\n  <WalletSkeleton />\n  <TopUpSkeleton />\n</div>',
  plans: "<PlansSkeleton plans={2} />",
  keys: "<KeysSkeleton rows={3} actions />",
} as const;

function Usage() {
  return (
    <div className="w-full max-w-xl">
      <UsageSkeleton quotas={3} />
    </div>
  );
}

function Wallet() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 w-full max-w-3xl">
      <WalletSkeleton grants={2} />
      <TopUpSkeleton packs={3} />
    </div>
  );
}

function Plans() {
  return (
    <div className="w-full max-w-3xl">
      <PlansSkeleton plans={3} points={3} />
    </div>
  );
}

function Keys() {
  return (
    <div className="w-full max-w-3xl">
      <div>
        <KeysSkeleton rows={4} actions />
      </div>
    </div>
  );
}

export default defineDemo({
  title: "Skeletons",
  description:
    "Loading placeholders with the same outer shape and spacing as Usage, Wallet, TopUp, Plans and Keys. WalletSkeleton and TopUpSkeleton are plain columns, so they sit side by side. From `@locusgraph/blocks`.",
  controls: { block: select(blocks) },
  playground: ({ block }) => renderBlock(block),
  code: ({ block }) => blockCode[block],
  props: [
    { name: "UsageSkeleton.quotas", type: "number", defaultValue: "2" },
    { name: "WalletSkeleton.grants", type: "number", defaultValue: "1" },
    { name: "TopUpSkeleton.packs", type: "number", defaultValue: "3" },
    { name: "PlansSkeleton.plans", type: "number", defaultValue: "2" },
    { name: "PlansSkeleton.points", type: "number", defaultValue: "2" },
    { name: "KeysSkeleton.rows", type: "number", defaultValue: "3" },
    { name: "KeysSkeleton.actions", type: "boolean", defaultValue: "false" },
    { name: "PlansSkeleton.currentIndex", type: "number", defaultValue: "0" },
  ],
  examples: {
    Usage: { description: "Three quota meters while usage loads.", component: Usage },
    Wallet: {
      description: "Wallet and TopUp side by side.",
      component: Wallet,
    },
    Plans: { description: "One hairline row per plan.", component: Plans },
    Keys: { description: "The API key table with its real headers.", component: Keys },
  },
  isNew: true,
});
