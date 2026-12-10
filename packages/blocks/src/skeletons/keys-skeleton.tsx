import {
  cn,
  SkeletonBar,
  SkeletonLoadingLabel,
  skeletonRootProps,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@locusgraph/components";

type KeysSkeletonProps = {
  rows?: number;
  actions?: boolean;
};

const columns = [
  { name: "Key", visibility: "hidden md:table-cell", bar: "w-36" },
  { name: "Product", visibility: "hidden sm:table-cell", bar: "w-20" },
  { name: "Created by", visibility: "hidden md:table-cell", bar: "w-32" },
  { name: "Created", visibility: "hidden md:table-cell", bar: "w-20" },
  { name: "Expires", visibility: "hidden sm:table-cell", bar: "w-20" },
] as const;

const cellClass = "px-0 pr-6 last:pr-0 sm:px-0 sm:pr-6 sm:last:pr-0";
const headClass = cn(cellClass, "h-9 text-xs font-normal text-muted-foreground");

function NameCellSkeleton() {
  return (
    <TableCell className={cn(cellClass, "w-full max-w-0 sm:w-auto sm:max-w-40")}>
      <div className="flex flex-col gap-1">
        <SkeletonBar className="h-4 w-28" />
        <SkeletonBar className="h-3 w-20 md:hidden" />
        <SkeletonBar className="h-3 w-24 sm:hidden" />
      </div>
    </TableCell>
  );
}

export function KeysSkeleton({ rows = 3, actions = false }: KeysSkeletonProps) {
  const count = Math.max(1, Math.floor(rows));
  return (
    <div data-slot="keys-skeleton" {...skeletonRootProps} className="w-full">
      <Table aria-hidden="true" className="border-t border-border">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className={headClass}>Name</TableHead>
            {columns.map((column) => (
              <TableHead key={column.name} className={cn(headClass, column.visibility)}>
                {column.name}
              </TableHead>
            ))}
            {actions && <TableHead className={cn(headClass, "w-0")} />}
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: count }, (_, row) => (
            <TableRow
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholder rows have no identity
              key={row}
              data-slot="keys-skeleton-row"
              className="hover:bg-transparent"
            >
              <NameCellSkeleton />
              {columns.map((column) => (
                <TableCell key={column.name} className={cn(cellClass, column.visibility)}>
                  <SkeletonBar className={`h-4 ${column.bar}`} />
                </TableCell>
              ))}
              {actions && (
                <TableCell className={cn(cellClass, "w-0 text-right")}>
                  <SkeletonBar className="ml-auto h-control-sm w-16 rounded-pill" />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <SkeletonLoadingLabel>Loading API keys…</SkeletonLoadingLabel>
    </div>
  );
}
