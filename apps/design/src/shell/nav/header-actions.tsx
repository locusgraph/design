import { Separator, ToggleGroup, ToggleGroupItem } from "@locusgraph/components";
import { Monitor as MonitorIcon, DeviceMobile as SmartphoneIcon } from "@phosphor-icons/react/ssr";
import { type ShellSettings, setParam } from "../../url-state";
import { MorphSearch } from "./header/morph-search";
import { SearchPill } from "./header/search-pill";
import { ThemeToggle } from "./header/theme-toggle";

type HeaderActionsProps = { settings: ShellSettings; onSearch: (query?: string) => void };

export function HeaderActions({ settings, onSearch }: HeaderActionsProps) {
  return (
    <>
      <SearchPill onClick={() => onSearch()} className="hidden sm:inline-flex" />
      <MorphSearch className="sm:hidden" width={220} onSubmit={onSearch} />
      <Separator orientation="vertical" className="ml-2 hidden sm:block" />
      <ToggleGroup
        type="single"
        size="sm"
        value={settings.viewport}
        onValueChange={(viewport) =>
          viewport && setParam("viewport", viewport === "desktop" ? null : viewport)
        }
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
      <Separator orientation="vertical" />
      <ThemeToggle theme={settings.theme} />
    </>
  );
}
