import type { CellTreemapItem } from "@locusgraph/components";
import {
  AppWindow as AppWindowIcon,
  Code as CodeIcon,
  Cpu as CpuIcon,
  FilmStrip as FilmStripIcon,
  Image as ImageIcon,
} from "@phosphor-icons/react/ssr";

export type Folder = {
  id: string;
  label: string;
  size: number;
  caches: number;
  icon?: React.ReactNode;
};

export const diskSize = 512;

export const folders: Folder[] = [
  {
    id: "photos",
    label: "Photos",
    size: 72.9,
    caches: 18.4,
    icon: <ImageIcon weight="bold" aria-hidden />,
  },
  {
    id: "apps",
    label: "Apps",
    size: 61.4,
    caches: 6.2,
    icon: <AppWindowIcon weight="bold" aria-hidden />,
  },
  {
    id: "developer",
    label: "Developer",
    size: 48.2,
    caches: 21.7,
    icon: <CodeIcon weight="bold" aria-hidden />,
  },
  {
    id: "system",
    label: "System",
    size: 38.5,
    caches: 3.2,
    icon: <CpuIcon weight="bold" aria-hidden />,
  },
  {
    id: "movies",
    label: "Movies",
    size: 31.6,
    caches: 0.8,
    icon: <FilmStripIcon weight="bold" aria-hidden />,
  },
  { id: "mail", label: "Mail", size: 22.4, caches: 9.1 },
  { id: "music", label: "Music", size: 17.8, caches: 1.2 },
  { id: "other", label: "Other", size: 14.1, caches: 4.4 },
];

export function formatGb(value: number) {
  return `${value.toFixed(1)} GB`;
}

export function toItems(list: Folder[]): CellTreemapItem[] {
  const used = list.reduce((sum, folder) => sum + folder.size, 0);
  return [
    { id: "free", label: "Free", value: diskSize - used, free: true },
    ...list.map((folder) => ({
      id: folder.id,
      label: folder.label,
      value: folder.size,
      lit: folder.caches / folder.size,
      icon: folder.icon,
    })),
  ];
}

export const spend: CellTreemapItem[] = [
  { id: "opus", label: "Opus", value: 18420, lit: 0.72 },
  { id: "sonnet", label: "Sonnet", value: 12960, lit: 0.41 },
  { id: "haiku", label: "Haiku", value: 3310, lit: 0.18 },
  { id: "embeddings", label: "Embeddings", value: 2150, lit: 0.55 },
  { id: "search", label: "Web search", value: 1240, lit: 0.3 },
];

export function formatUsd(value: number) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}
