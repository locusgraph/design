import { Separator, ToggleGroup, ToggleGroupItem } from "@locusgraph/components";
import { Monitor as MonitorIcon, DeviceMobile as SmartphoneIcon } from "@phosphor-icons/react/ssr";
import { type ShellSettings, setParam } from "../../url-state";
import { MorphSearch } from "./header/morph-search";
import { SearchPill } from "./header/search-pill";
import { ThemeToggle } from "./header/theme-toggle";

type HeaderActionsProps = {
  settings: ShellSettings;
  onSearch: (query?: string) => void;
  showPreviewSize: boolean;
};

function PreviewSizeToggle({ viewport }: { viewport: ShellSettings["viewport"] }) {
  return (
    <>
      <Separator orientation="vertical" className="ml-2 hidden sm:block" />
      <ToggleGroup
        type="single"
        size="sm"
        value={viewport}
        onValueChange={(next) => next && setParam("viewport", next === "desktop" ? null : next)}
        aria-label="Preview size"
        className="hidden sm:flex"
      >
        <ToggleGroupItem value="desktop" aria-label="Desktop preview" className="size-control-sm">
          <MonitorIcon weight="bold" aria-hidden />
        </ToggleGroupItem>
        <ToggleGroupItem value="mobile" aria-label="Mobile preview" className="size-control-sm">
          <SmartphoneIcon weight="bold" aria-hidden />
        </ToggleGroupItem>
      </ToggleGroup>
    </>
  );
}

export function HeaderActions({ settings, onSearch, showPreviewSize }: HeaderActionsProps) {
  return (
    <>
      <SearchPill onClick={() => onSearch()} className="hidden sm:inline-flex" />
      <MorphSearch className="sm:hidden" width={220} onSubmit={onSearch} />
      {showPreviewSize && <PreviewSizeToggle viewport={settings.viewport} />}
      <Separator orientation="vertical" className={showPreviewSize ? undefined : "ml-2"} />
      <ThemeToggle theme={settings.theme} />
    </>
  );
}
