import {
  cn,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@locusgraph/components";
import type * as React from "react";
import { BlockActionOutcome, BlockActions } from "../actions/block-actions";
import { LocalDate } from "../dates/local-date";
import type { ApiKeyRow, BlockAction, PendingBlockAction, SettledBlockAction } from "../types";

type KeysProps = {
  keys: ApiKeyRow[];
  actions?: ((key: ApiKeyRow) => React.ReactNode) | BlockAction[];
  onAction?: (actionId: string, key: ApiKeyRow) => void;
  highlightedId?: string;
  pending?: PendingBlockAction;
  settled?: SettledBlockAction;
};

type KeyActionProps = Pick<KeysProps, "actions" | "onAction" | "pending" | "settled">;

function keyActions({ actions, onAction, pending, settled }: KeyActionProps, key: ApiKeyRow) {
  if (typeof actions === "function") return actions(key);
  if (settled?.target === key.id) {
    return <BlockActionOutcome label={settled.label} className="justify-end" />;
  }
  return (
    <BlockActions
      actions={actions ?? []}
      defaultVariant="ghost"
      className="justify-end"
      locked={Boolean(pending || settled)}
      pendingActionId={pending?.target === key.id ? pending.actionId : undefined}
      onAction={onAction && ((actionId) => onAction(actionId, key))}
    />
  );
}

const cellClass = "px-0 pr-6 last:pr-0 sm:px-0 sm:pr-6 sm:last:pr-0";
const headClass = cn(cellClass, "h-9 text-xs font-normal text-muted-foreground");
const revealOnHover =
  "[@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/key:opacity-100 focus-within:opacity-100";

function hasActions(actions: KeysProps["actions"]) {
  return typeof actions === "function" || Boolean(actions?.length);
}

function dateOr(value: string | null, empty: string) {
  return value ? <LocalDate value={value} /> : empty;
}

function expiryPhrase(expiresAt: string | null) {
  return expiresAt ? (
    <>
      Expires <LocalDate value={expiresAt} />
    </>
  ) : (
    "Never expires"
  );
}

export function Keys({ keys, actions, onAction, highlightedId, pending, settled }: KeysProps) {
  const showActions = hasActions(actions);
  return (
    <Table data-slot="keys" className="border-t border-border">
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={headClass}>Name</TableHead>
          <TableHead className={cn(headClass, "hidden md:table-cell")}>Key</TableHead>
          <TableHead className={cn(headClass, "hidden sm:table-cell")}>Product</TableHead>
          <TableHead className={cn(headClass, "hidden md:table-cell")}>Created by</TableHead>
          <TableHead className={cn(headClass, "hidden md:table-cell")}>Created</TableHead>
          <TableHead className={cn(headClass, "hidden sm:table-cell")}>Expires</TableHead>
          {showActions && <TableHead className={cn(headClass, "w-0")} />}
        </TableRow>
      </TableHeader>
      <TableBody>
        {keys.map((key) => (
          <TableRow
            key={key.id}
            data-new={key.id === highlightedId ? "" : undefined}
            className="group/key transition-colors duration-1000 data-new:bg-accent"
          >
            <TableCell className={cn(cellClass, "w-full max-w-0 sm:w-auto sm:max-w-40")}>
              <span className="block truncate font-medium">{key.name ?? "Untitled"}</span>
              <span className="block truncate font-mono text-xs text-muted-foreground md:hidden">
                {key.maskedKey}
              </span>
              <span className="block truncate text-xs text-muted-foreground sm:hidden">
                {key.productLabel} · {expiryPhrase(key.expiresAt)}
              </span>
            </TableCell>
            <TableCell
              className={cn(
                cellClass,
                "hidden font-mono text-xs text-muted-foreground md:table-cell"
              )}
            >
              {key.maskedKey}
            </TableCell>
            <TableCell className={cn(cellClass, "hidden sm:table-cell")}>
              {key.productLabel}
            </TableCell>
            <TableCell className={cn(cellClass, "hidden text-muted-foreground md:table-cell")}>
              {key.createdBy}
            </TableCell>
            <TableCell
              className={cn(cellClass, "hidden text-muted-foreground tabular-nums md:table-cell")}
            >
              {dateOr(key.createdAt, "—")}
            </TableCell>
            <TableCell
              className={cn(cellClass, "hidden text-muted-foreground tabular-nums sm:table-cell")}
            >
              {dateOr(key.expiresAt, "Never")}
            </TableCell>
            {showActions && (
              <TableCell
                className={cn(cellClass, revealOnHover, "w-0 text-right whitespace-nowrap")}
              >
                {keyActions({ actions, onAction, pending, settled }, key)}
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
