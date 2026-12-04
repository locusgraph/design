import { Button, CellTreemap, type CellTreemapItem, Spinner } from "@locusgraph/components";
import {
  ArrowClockwise as ArrowClockwiseIcon,
  Check as CheckIcon,
} from "@phosphor-icons/react/ssr";
import { useEffect, useState } from "react";
import { diskSize, folders, formatGb, formatUsd, spend, toItems } from "./treemap-data";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function describe(item: CellTreemapItem | null, selected: string[], list: typeof folders) {
  if (item)
    return `${item.label} · ${formatGb(item.value)} · ${Math.round((item.value / diskSize) * 100)}% of the disk`;
  if (selected.length === 0) return "Lit cells are caches you can clear";
  const caches = list
    .filter((folder) => selected.includes(folder.id))
    .reduce((sum, folder) => sum + folder.caches, 0);
  return `${selected.length} selected · ${formatGb(caches)} of caches`;
}

export function StorageCard() {
  const [list, setList] = useState(folders);
  const [selected, setSelected] = useState<string[]>([]);
  const [active, setActive] = useState<CellTreemapItem | null>(null);
  const [scan, setScan] = useState(0);
  const [phase, setPhase] = useState<"idle" | "working" | "done">("idle");
  const [freed, setFreed] = useState(0);
  const used = list.reduce((sum, folder) => sum + folder.size, 0);
  const caches = list
    .filter((folder) => selected.includes(folder.id))
    .reduce((sum, folder) => sum + folder.caches, 0);

  useEffect(() => {
    if (phase !== "done") return;
    const timer = setTimeout(() => setPhase("idle"), 2000);
    return () => clearTimeout(timer);
  }, [phase]);

  const cleanUp = async () => {
    setPhase("working");
    await wait(700);
    setFreed(caches);
    setList((current) =>
      current.map((folder) =>
        selected.includes(folder.id)
          ? { ...folder, size: folder.size - folder.caches, caches: 0 }
          : folder
      )
    );
    setSelected([]);
    setPhase("done");
  };

  return (
    <div className="flex w-full max-w-xl flex-col gap-4 border border-border bg-card p-5 text-card-foreground">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-medium tabular-nums">{formatGb(used)}</span>
            <span className="text-sm text-muted-foreground">of {diskSize} GB used</span>
          </p>
          <p role="status" className="flex items-center gap-1.5 text-sm text-muted-foreground">
            {phase === "done" ? (
              <CheckIcon weight="bold" aria-hidden className="size-3.5 text-foreground" />
            ) : null}
            {phase === "done" ? `${formatGb(freed)} back` : describe(active, selected, list)}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Scan again"
          onClick={() => {
            setList(folders);
            setSelected([]);
            setScan((count) => count + 1);
          }}
        >
          <ArrowClockwiseIcon weight="bold" aria-hidden />
        </Button>
      </div>
      <CellTreemap
        aria-label="Disk usage by folder"
        items={toItems(list)}
        formatValue={formatGb}
        selected={selected}
        onSelectedChange={setSelected}
        onActiveChange={setActive}
        revealKey={scan}
        className="h-52"
      />
      <div className="flex min-h-control items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Click a tile to pick it, Shift or Cmd adds more.
        </p>
        <Button
          variant="secondary"
          disabled={caches === 0 || phase !== "idle"}
          aria-busy={phase === "working"}
          onClick={cleanUp}
        >
          {phase === "working" ? <Spinner /> : null}
          {phase === "working"
            ? "Clearing"
            : caches > 0
              ? `Clear ${formatGb(caches)}`
              : "Clear caches"}
        </Button>
      </div>
    </div>
  );
}

export function Spend() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <CellTreemap
        aria-label="Spend by model this month"
        items={spend}
        formatValue={formatUsd}
        className="h-44"
      />
      <p className="text-sm text-muted-foreground">
        Lit cells show the share spent by agents running unattended.
      </p>
    </div>
  );
}

export function Narrow() {
  return (
    <div className="w-full max-w-xs">
      <CellTreemap
        aria-label="Disk usage by folder"
        items={toItems(folders)}
        formatValue={formatGb}
        className="h-40"
      />
    </div>
  );
}
