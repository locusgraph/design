import type { ChartConfig } from "@locusgraph/components";

export const ranges = ["3M", "6M", "12M"] as const;

export type Range = (typeof ranges)[number];

const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const runs = [31, 29, 34, 38, 36, 40, 42, 51, 47, 63, 72, 82];
const toolCalls = [12, 11, 14, 16, 15, 17, 18, 23, 21, 29, 34, 39];
const revenue = [9.1, 9.4, 9.8, 10.6, 10.9, 11.8, 12.4, 13.9, 13.1, 15.8, 17.2, 19.6];

const monthsIn: Record<Range, number> = { "3M": 3, "6M": 6, "12M": 12 };

export const usageRows = months.map((month, index) => ({
  month,
  runs: runs[index] * 1000,
  toolCalls: toolCalls[index] * 1000,
}));

export const revenueRows = months.map((month, index) => ({
  month,
  amount: Math.round(revenue[index] * 1000),
}));

export function lastMonths<Row>(rows: Row[], range: Range) {
  return rows.slice(-monthsIn[range]);
}

export function totalOf<Row>(rows: Row[], pick: (row: Row) => number) {
  return rows.reduce((sum, row) => sum + pick(row), 0);
}

export function changeOf<Row>(rows: Row[], pick: (row: Row) => number) {
  const first = pick(rows[0]);
  const last = pick(rows[rows.length - 1]);
  return ((last - first) / first) * 100;
}

export const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const money = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

export const usageConfig = {
  runs: { label: "Agent runs", color: "var(--locus-chart-1)" },
  toolCalls: { label: "Tool calls", color: "var(--locus-chart-2)" },
} satisfies ChartConfig;

export const revenueConfig = {
  amount: { label: "Revenue", color: "var(--locus-chart-1)" },
} satisfies ChartConfig;
