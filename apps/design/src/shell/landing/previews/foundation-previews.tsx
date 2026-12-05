import {
  Badge,
  Button,
  Input,
  SkeletonAvatar,
  SkeletonText,
  Spinner,
  Switch,
} from "@locusgraph/components";
import { Check as CheckIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { ExhibitToggle } from "./exhibit-toggle";

type UpgradeStep = "idle" | "working" | "done";

function useUpgrade() {
  const [step, setStep] = useState<UpgradeStep>("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const after = (next: UpgradeStep, wait: number, then?: () => void) => {
    timer.current = window.setTimeout(() => {
      setStep(next);
      then?.();
    }, wait);
  };
  const start = () => {
    clearTimeout(timer.current);
    setStep("working");
    after("done", 900, () => after("idle", 1800));
  };
  const reset = () => {
    clearTimeout(timer.current);
    setStep("idle");
  };
  return { step, start, reset };
}

const upgradeLabel: Record<UpgradeStep, string> = {
  idle: "Upgrade",
  working: "Upgrading",
  done: "Upgraded",
};

export function ComponentsPreview() {
  const upgrade = useUpgrade();
  const [alerts, setAlerts] = useState(true);
  return (
    <div className="flex w-full max-w-60 flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          className="exhibit-swap min-w-28"
          disabled={upgrade.step === "working"}
          data-step={upgrade.step}
          onClick={upgrade.start}
        >
          {upgrade.step === "working" && <Spinner aria-hidden />}
          {upgrade.step === "done" && <CheckIcon weight="bold" aria-hidden />}
          <span key={upgrade.step} className="exhibit-swap-label">
            {upgradeLabel[upgrade.step]}
          </span>
        </Button>
        <Button size="sm" variant="outline" onClick={upgrade.reset}>
          Cancel
        </Button>
      </div>
      <Input placeholder="Search keys" aria-label="Search keys" />
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2">
          <Switch checked={alerts} onCheckedChange={setAlerts} aria-label="Usage alerts" />
          Usage alerts
        </span>
        <Badge variant={alerts ? "success" : "outline"} className="transition-colors duration-200">
          {alerts ? "Active" : "Paused"}
        </Badge>
      </div>
    </div>
  );
}

type SkeletonView = "loading" | "loaded";

const skeletonOptions: { value: SkeletonView; label: string }[] = [
  { value: "loading", label: "Loading" },
  { value: "loaded", label: "Loaded" },
];

function useSkeletonView() {
  const [picked, setPicked] = useState<SkeletonView>();
  const [cycled, setCycled] = useState<SkeletonView>("loading");
  useEffect(() => {
    if (picked) return;
    const timer = setTimeout(
      () => setCycled((view) => (view === "loading" ? "loaded" : "loading")),
      cycled === "loading" ? 2200 : 3000
    );
    return () => clearTimeout(timer);
  }, [picked, cycled]);
  return { view: picked ?? cycled, pick: setPicked };
}

function LoadedProfile() {
  return (
    <div className="flex w-full items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-pill bg-[#10a37f]/15 font-mono text-xs text-[#0b7a5f] dark:text-[#5fd4b0]">
        AR
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1 text-sm leading-tight">
        <span className="font-medium">Ada Rivera</span>
        <span className="truncate text-muted-foreground">ada@northwind.io</span>
        <span className="text-xs text-faint">Pro plan, renews May 1</span>
      </span>
    </div>
  );
}

export function SkeletonsPreview() {
  const { view, pick } = useSkeletonView();
  return (
    <div className="flex w-full max-w-64 flex-col items-center gap-6">
      <div className="exhibit-stack grid w-full" data-view={view}>
        <div
          className="exhibit-layer landing-skeletons flex items-start gap-3"
          data-layer="loading"
        >
          <SkeletonAvatar />
          <SkeletonText lines={3} className="flex-1" />
        </div>
        <div className="exhibit-layer" data-layer="loaded" aria-hidden={view !== "loaded"}>
          <LoadedProfile />
        </div>
      </div>
      <ExhibitToggle
        label="Skeleton state"
        options={skeletonOptions}
        value={view}
        onChange={pick}
      />
    </div>
  );
}
