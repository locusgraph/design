import { Button, Kbd } from "@locusgraph/components";
import { MagnifyingGlass as SearchIcon } from "@phosphor-icons/react/ssr";

type SearchPillProps = { onClick: () => void; className?: string };

export function SearchPill({ onClick, className }: SearchPillProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onClick}
      className={["search-pill w-64 justify-between font-sans font-normal", className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="flex items-center gap-2">
        <SearchIcon weight="bold" aria-hidden className="search-pill-icon" />
        <span className="search-pill-label">Search the docs…</span>
      </span>
      <Kbd className="search-pill-kbd">⌘K</Kbd>
    </Button>
  );
}
