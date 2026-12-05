import { Progress } from "@locusgraph/components";
import type * as React from "react";
import { BillingInvoices, SectionHeading } from "./billing-invoices";

const seats = { used: 12, total: 20 };
const seatNumbers = Array.from({ length: seats.total }, (_, index) => index + 1);

function SeatMeter() {
  return (
    <span aria-hidden className="flex gap-[3px]">
      {seatNumbers.map((seat) => (
        <span
          key={seat}
          className={
            seat <= seats.used ? "h-3 w-[3px] bg-foreground" : "h-3 w-[3px] bg-foreground/12"
          }
        />
      ))}
    </span>
  );
}

function Figure({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5 py-5 sm:px-6 sm:first:pl-0">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-xl font-semibold tracking-[-0.02em] tabular-nums">{value}</dd>
      <dd className="text-xs text-muted-foreground">{children}</dd>
    </div>
  );
}

function BillingSummary() {
  return (
    <dl className="grid border-y border-border max-sm:divide-y max-sm:divide-border sm:grid-cols-3 sm:divide-x sm:divide-border">
      <Figure label="Plan" value="Team">
        Renews 1 Nov 2026
      </Figure>
      <Figure label="Seats" value={`${seats.used} of ${seats.total}`}>
        <span className="flex items-center gap-3">
          <SeatMeter />
          {seats.total - seats.used} free
        </span>
      </Figure>
      <Figure label="Next invoice" value="$480.00">
        1 Nov, Visa ending 4242
      </Figure>
    </dl>
  );
}

function BillingUsage() {
  return (
    <section aria-label="Usage">
      <SectionHeading title="Usage" aside="Resets in 26 days" />
      <div className="flex flex-col gap-2.5 border-t border-border pt-4">
        <div className="flex items-baseline justify-between gap-4 text-sm">
          <span>Agent runs</span>
          <span className="tabular-nums">
            82,400 <span className="text-muted-foreground">/ 100,000</span>
          </span>
        </div>
        <Progress
          value={82.4}
          tone="auto"
          className="h-1"
          aria-label="Agent runs this month"
          getValueLabel={() => "82,400 of 100,000 included runs"}
        />
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-warn">82% used.</span> Past 100,000, runs bill at $0.40
          per thousand.
        </p>
      </div>
    </section>
  );
}

export function BillingOverview() {
  return (
    <div className="flex max-w-4xl flex-col gap-12">
      <BillingSummary />
      <BillingUsage />
      <BillingInvoices />
    </div>
  );
}
