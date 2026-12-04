import { CellTreemap } from "@locusgraph/components";
import { defineDemo, toggle } from "../../../registry/define-demo";
import { folders, formatGb, toItems } from "./cell-treemap/treemap-data";
import { Narrow, Spend, StorageCard } from "./cell-treemap/treemap-examples";

export default defineDemo({
  title: "Cell Treemap",
  isNew: true,
  description:
    "A treemap drawn in small square cells. Each tile's area is its value and its lit cells a second measure, such as what can be cleared. Cells light up from the bottom when the chart arrives, point at a tile to quiet the rest, click to pick it (Shift or Cmd adds more), and when a value changes the tiles slide to their new places while the cells that went away switch off. Free space twinkles.",
  controls: { free: toggle(true) },
  playground: ({ free }) => (
    <div className="flex min-h-[18rem] w-full items-center justify-center">
      <CellTreemap
        aria-label="Disk usage by folder"
        items={toItems(folders).filter((item) => free || !item.free)}
        formatValue={formatGb}
        className="h-52 max-w-xl"
      />
    </div>
  ),
  code: ({ free }) =>
    `<CellTreemap\n  aria-label="Disk usage by folder"\n  items={[\n${free ? '    { id: "free", label: "Free", value: 185.5, free: true },\n' : ""}    { id: "photos", label: "Photos", value: 72.9, lit: 0.25, icon: <ImageIcon weight="bold" aria-hidden /> },\n    { id: "apps", label: "Apps", value: 61.4, lit: 0.1 },\n  ]}\n  formatValue={(value) => \`\${value.toFixed(1)} GB\`}\n/>`,
  props: [
    { name: "items", type: "{ id, label, value, lit?, color?, icon?, free? }[]" },
    { name: "formatValue", type: "(value: number) => string", defaultValue: "toLocaleString" },
    { name: "selected", type: "string[]" },
    { name: "defaultSelected", type: "string[]", defaultValue: "[]" },
    { name: "onSelectedChange", type: "(ids: string[]) => void" },
    { name: "onActiveChange", type: "(item: CellTreemapItem | null) => void" },
    { name: "revealKey", type: "string | number" },
  ],
  examples: {
    StorageCard: {
      description:
        "A disk card. Lit cells are caches. Pick folders and clear them: the caches' cells switch off, the tiles shrink and slide, Free grows, and the line under the total answers with what came back. Scan again lights the cells up from scratch.",
      component: StorageCard,
      code: `const [selected, setSelected] = useState<string[]>([]);\nconst [active, setActive] = useState<CellTreemapItem | null>(null);\n\n<CellTreemap\n  aria-label="Disk usage by folder"\n  items={items}\n  formatValue={formatGb}\n  selected={selected}\n  onSelectedChange={setSelected}\n  onActiveChange={setActive}\n  revealKey={scan}\n/>`,
    },
    Spend: {
      description:
        "Spend by model. Colours come from the series palette in order; lit cells show the unattended share.",
      component: Spend,
      code: `<CellTreemap\n  aria-label="Spend by model this month"\n  items={[\n    { id: "opus", label: "Opus", value: 18420, lit: 0.72 },\n    { id: "sonnet", label: "Sonnet", value: 12960, lit: 0.41 },\n  ]}\n  formatValue={formatUsd}\n/>`,
    },
    Narrow: {
      description: "Tiles too small for a label keep only their cells; the name is still read out.",
      component: Narrow,
      code: `<CellTreemap aria-label="Disk usage by folder" items={items} className="h-40 max-w-xs" />`,
    },
  },
});
