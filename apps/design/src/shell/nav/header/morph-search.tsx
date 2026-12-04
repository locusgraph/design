import { MagnifyingGlass as MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import {
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  useRef,
  useState,
} from "react";

export function MorphSearch({
  label = "Search the docs",
  placeholder = "Search the docs…",
  width = 240,
  onSubmit,
  className,
}: {
  label?: string;
  placeholder?: string;
  width?: number;
  onSubmit?: (query: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function expand(event: MouseEvent<HTMLButtonElement>) {
    if (open) {
      input.current?.focus();
      return;
    }
    setInstant(event.detail === 0);
    setOpen(true);
    requestAnimationFrame(() => input.current?.focus({ preventScroll: true }));
  }

  function collapse(returnFocus: boolean) {
    setInstant(false);
    setOpen(false);
    setQuery("");
    if (returnFocus) trigger.current?.focus();
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) return;
    onSubmit?.(query.trim());
    collapse(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setInstant(true);
      setOpen(false);
      setQuery("");
      trigger.current?.focus();
    }
  }

  return (
    <div
      className={["morph-search", className].filter(Boolean).join(" ")}
      data-open={open}
      data-instant={instant || undefined}
      style={{ "--morph-width": `${width}px` } as CSSProperties}
    >
      <form role="search" className="morph-search-bar" onSubmit={submit}>
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => {
            if (!query) collapse(false);
          }}
          placeholder={placeholder}
          aria-label={label}
          tabIndex={open ? 0 : -1}
          aria-hidden={!open}
          className="morph-search-input"
        />
        <kbd className="morph-search-hint" aria-hidden>
          esc
        </kbd>
      </form>
      <button
        ref={trigger}
        type="button"
        className="morph-search-trigger"
        aria-label={label}
        aria-expanded={open}
        onClick={expand}
        tabIndex={open ? -1 : 0}
      >
        <MagnifyingGlassIcon weight="bold" aria-hidden />
      </button>
    </div>
  );
}
