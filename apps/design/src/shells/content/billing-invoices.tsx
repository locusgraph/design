import {
  Button,
  cn,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@locusgraph/components";
import { DownloadSimple as DownloadIcon } from "@phosphor-icons/react/ssr";
import type * as React from "react";

type InvoiceStatus = "Paid" | "Refunded";

const invoices: { id: string; date: string; amount: string; status: InvoiceStatus }[] = [
  { id: "INV-1042", date: "1 Oct 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-0981", date: "1 Sep 2026", amount: "$480.00", status: "Paid" },
  { id: "INV-0917", date: "1 Aug 2026", amount: "$360.00", status: "Refunded" },
];

export function SectionHeading({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 pb-3">
      <h2 className="text-sm font-semibold">{title}</h2>
      {aside && <span className="text-xs text-muted-foreground">{aside}</span>}
    </div>
  );
}

function InvoiceStatusLabel({ status }: { status: InvoiceStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-pill",
          status === "Paid" ? "bg-good" : "shadow-[inset_0_0_0_1.5px_var(--locus-faint)]"
        )}
      />
      <span className={status === "Paid" ? "text-foreground" : "text-muted-foreground"}>
        {status}
      </span>
    </span>
  );
}

const cellClass = "px-0 pr-6 sm:px-0 sm:pr-6 last:pr-0 sm:last:pr-0";
const headClass = cn(cellClass, "h-9 text-xs font-normal text-muted-foreground");

export function BillingInvoices() {
  return (
    <section aria-label="Invoices">
      <SectionHeading
        title="Invoices"
        aside={
          <a
            href="#invoices"
            className="locus-focus-ring underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
          >
            View all
          </a>
        }
      />
      <Table className="border-t border-border">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className={headClass}>Invoice</TableHead>
            <TableHead className={headClass}>Date</TableHead>
            <TableHead className={headClass}>Status</TableHead>
            <TableHead className={cn(headClass, "text-right")}>Amount</TableHead>
            <TableHead className={cn(headClass, "w-10")}>
              <span className="sr-only">Download</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id} className="group/invoice">
              <TableCell className={cn(cellClass, "font-mono text-xs")}>{invoice.id}</TableCell>
              <TableCell className={cn(cellClass, "text-muted-foreground")}>
                {invoice.date}
              </TableCell>
              <TableCell className={cellClass}>
                <InvoiceStatusLabel status={invoice.status} />
              </TableCell>
              <TableCell className={cn(cellClass, "text-right tabular-nums")}>
                {invoice.amount}
              </TableCell>
              <TableCell className={cn(cellClass, "text-right")}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7 text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover/invoice:opacity-100 focus-visible:opacity-100"
                >
                  <DownloadIcon weight="bold" aria-hidden data-icon-motion="lean-down" />
                  <span className="sr-only">Download {invoice.id}</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
