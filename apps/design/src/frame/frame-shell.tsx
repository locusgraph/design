import { useDocumentTheme } from "../shell/theme/document-theme";
import { findShellEntry } from "../shells/registry/load-shells";
import type { Theme } from "../url-state";

type FrameShellProps = { id: string; theme: Theme };

export function FrameShell({ id, theme }: FrameShellProps) {
  useDocumentTheme(theme);
  const entry = findShellEntry(id);
  if (!entry) {
    return <p className="p-8 text-sm text-muted-foreground">Unknown shell: {id}</p>;
  }
  const Shell = entry.component;
  return <Shell />;
}
