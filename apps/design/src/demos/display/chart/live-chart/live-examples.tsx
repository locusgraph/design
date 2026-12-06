import {
  Button,
  ChartCard,
  ChartHeader,
  LiveChart,
  LiveChartSeriesToggle,
  LiveChartWindows,
  ToggleGroup,
  ToggleGroupItem,
} from "@locusgraph/components";
import { useEffect, useState } from "react";
import { toCandles, useLiveFeed } from "./live-feed";
import {
  candleWindows,
  costFeed,
  latencyFeed,
  latencyWindows,
  modelFeeds,
  models,
  ms,
  perSecond,
  usd,
} from "./live-presets";

export function RunLatency() {
  const [seconds, setSeconds] = useState(30);
  const { data, value } = useLiveFeed(latencyFeed);
  return (
    <ChartCard className="max-w-xl">
      <ChartHeader
        title="p50 latency"
        value={<span>{ms(value)}</span>}
        action={
          <LiveChartWindows windows={latencyWindows} value={seconds} onValueChange={setSeconds} />
        }
      />
      <LiveChart
        aria-label="p50 latency, live"
        data={data}
        value={value}
        window={seconds}
        formatValue={ms}
        referenceLine={{ value: 400, label: "SLO 400 ms" }}
      />
    </ChartCard>
  );
}

export function RunCost() {
  const [mode, setMode] = useState<"line" | "candle">("candle");
  const [seconds, setSeconds] = useState(120);
  const { data, value } = useLiveFeed(costFeed);
  const { candles, live } = toCandles(data, 5);
  return (
    <ChartCard className="max-w-xl">
      <ChartHeader
        title="Cost per run"
        value={<span>{usd(value)}</span>}
        action={
          <>
            <ToggleGroup
              type="single"
              size="sm"
              aria-label="Chart type"
              value={mode}
              onValueChange={(next) => next && setMode(next as "line" | "candle")}
            >
              <ToggleGroupItem value="line" className="px-2.5 text-xs">
                Line
              </ToggleGroupItem>
              <ToggleGroupItem value="candle" className="px-2.5 text-xs">
                Candles
              </ToggleGroupItem>
            </ToggleGroup>
            <LiveChartWindows windows={candleWindows} value={seconds} onValueChange={setSeconds} />
          </>
        }
      />
      <LiveChart
        aria-label="Cost per run, live"
        mode={mode}
        data={data}
        value={value}
        candles={candles}
        liveCandle={live}
        candleWidth={5}
        window={seconds}
        exaggerate
        formatValue={usd}
      />
    </ChartCard>
  );
}

export function ModelThroughput() {
  const [hidden, setHidden] = useState<string[]>([]);
  const first = useLiveFeed(modelFeeds[0]);
  const second = useLiveFeed(modelFeeds[1]);
  const third = useLiveFeed(modelFeeds[2]);
  const feeds = [first, second, third];
  const series = models.map((model, index) => ({
    ...model,
    data: feeds[index]?.data ?? [],
    value: feeds[index]?.value ?? 0,
  }));
  return (
    <ChartCard className="max-w-xl">
      <ChartHeader
        title="Tokens per second"
        action={
          <LiveChartSeriesToggle series={models} hidden={hidden} onHiddenChange={setHidden} />
        }
      />
      <LiveChart
        aria-label="Tokens per second by model, live"
        series={series}
        hiddenSeries={hidden}
        window={60}
        formatValue={perSecond}
      />
    </ChartCard>
  );
}

export function ConnectAndPause() {
  const [connected, setConnected] = useState(false);
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const { data, value } = useLiveFeed(latencyFeed, connected);
  const paused = pausedAt !== null;
  useEffect(() => {
    if (connected) return;
    const timer = window.setTimeout(() => setConnected(true), 2400);
    return () => window.clearTimeout(timer);
  }, [connected]);
  return (
    <ChartCard className="max-w-xl">
      <ChartHeader
        title="Queue wait"
        value={
          connected ? (
            <span>{ms(pausedAt ?? value)}</span>
          ) : (
            <span className="text-faint">Connecting</span>
          )
        }
        action={
          <>
            <Button size="sm" variant="ghost" onClick={() => setConnected(false)}>
              Reconnect
            </Button>
            <Button size="sm" variant="outline" onClick={() => setPausedAt(paused ? null : value)}>
              {paused ? "Resume" : "Pause"}
            </Button>
          </>
        }
      />
      <LiveChart
        aria-label="Queue wait, live"
        data={connected ? data : []}
        value={value}
        loading={!connected}
        paused={paused}
        formatValue={ms}
      />
    </ChartCard>
  );
}
