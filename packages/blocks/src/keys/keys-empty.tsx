import { Button } from "@locusgraph/components";
import { Plus as PlusIcon } from "@phosphor-icons/react/ssr";
import type { LinkComponent } from "../types";

type KeysEmptyProps = {
  newKeyHref?: string;
  description?: string;
  linkComponent?: LinkComponent | "a";
};

export function KeysEmpty({
  newKeyHref,
  description = newKeyHref
    ? "Make one to let your code call LocusGraph."
    : "Ask an owner to make one for this organization.",
  linkComponent: Link = "a",
}: KeysEmptyProps) {
  return (
    <div
      data-slot="keys-empty"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y border-border py-4"
    >
      <p className="min-w-0 text-sm">
        No API keys yet. <span className="text-muted-foreground">{description}</span>
      </p>
      {newKeyHref && (
        <Button asChild size="sm">
          <Link href={newKeyHref}>
            <PlusIcon weight="bold" aria-hidden />
            New key
          </Link>
        </Button>
      )}
    </div>
  );
}
