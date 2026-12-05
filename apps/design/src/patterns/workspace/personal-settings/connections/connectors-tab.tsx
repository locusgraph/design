import { Button } from "@locusgraph/components";
import { CheckCircle as ConnectedIcon, LockSimple as LockIcon } from "@phosphor-icons/react/ssr";
import { rowHover, SettingsBlock } from "../setting-rows";
import type { Connector } from "../settings-data";

type ConnectorsTabProps = {
  connectors: Connector[];
  connected: string[];
  agentEndpoint: string;
  onToggle: (connector: Connector, connect: boolean) => void;
};

function ConnectorRow({
  connector,
  live,
  onToggle,
}: {
  connector: Connector;
  live: boolean;
  onToggle: ConnectorsTabProps["onToggle"];
}) {
  const ConnectorIcon = connector.icon;
  return (
    <li className={`${rowHover} flex items-center gap-3 py-3`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
        <ConnectorIcon weight="bold" aria-hidden className="size-4.5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-medium">
          {connector.name}
          {live ? (
            <span className="inline-flex items-center gap-1 text-xs font-normal text-good">
              <ConnectedIcon weight="fill" aria-hidden className="size-3.5" />
              Connected
            </span>
          ) : null}
        </span>
        <span className="text-xs text-pretty text-muted-foreground">{connector.does}</span>
        <span className="text-2xs text-faint">Reads: {connector.reads}</span>
      </div>
      <Button
        type="button"
        size="sm"
        variant={live ? "ghost" : "outline"}
        aria-label={`${live ? "Disconnect" : "Connect"} ${connector.name}`}
        onClick={() => onToggle(connector, !live)}
      >
        {live ? "Disconnect" : "Connect"}
      </Button>
    </li>
  );
}

function ConnectorsTab({ connectors, connected, agentEndpoint, onToggle }: ConnectorsTabProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
      <SettingsBlock title="Your tools" count={connected.length}>
        <ul className="flex flex-col">
          {connectors.map((connector) => (
            <ConnectorRow
              key={connector.id}
              connector={connector}
              live={connected.includes(connector.id)}
              onToggle={onToggle}
            />
          ))}
        </ul>
      </SettingsBlock>
      <aside className="flex flex-col gap-8">
        <SettingsBlock title="Your agents">
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
            Point Claude Code, Cursor or your own bot at the team graph. It acts as you, and its
            work shows in the feed with an Agent badge.
          </p>
          <code className="truncate bg-muted px-2 py-1 font-mono text-xs">{agentEndpoint}</code>
        </SettingsBlock>
        <p className="flex items-start gap-1.5 text-xs text-pretty text-faint">
          <LockIcon weight="bold" aria-hidden className="mt-0.5 size-3 shrink-0" />
          Connections are yours alone. Teammates and admins don't see what a tool reads, only what
          you choose to share.
        </p>
      </aside>
    </div>
  );
}

export { ConnectorsTab, type ConnectorsTabProps };
