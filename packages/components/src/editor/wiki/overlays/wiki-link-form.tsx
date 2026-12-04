"use client";

import * as React from "react";
import { Button } from "../../../action/button";

type WikiLinkFormProps = { range: Range | null; onDone: () => void };

function normalizedUrl(url: string) {
  return /^(https?:|mailto:)/.test(url) ? url : `https://${url}`;
}

function WikiLinkForm({ range, onDone }: WikiLinkFormProps) {
  const [url, setUrl] = React.useState("");
  return (
    <form
      className="flex items-center gap-1 px-0.5"
      onSubmit={(event) => {
        event.preventDefault();
        const selection = window.getSelection();
        if (range && selection) {
          selection.removeAllRanges();
          selection.addRange(range);
          if (url.trim()) document.execCommand("createLink", false, normalizedUrl(url.trim()));
          else document.execCommand("unlink");
        }
        onDone();
      }}
    >
      <input
        ref={(input) => input?.focus()}
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        onKeyDown={(event) => event.key === "Escape" && onDone()}
        placeholder="Paste a link…"
        aria-label="Link URL"
        className="h-7 w-56 rounded-sm border bg-background px-2 text-[0.82rem] outline-none focus-visible:border-ring"
      />
      <Button type="submit" size="xs" variant="ghost">
        Link
      </Button>
    </form>
  );
}

export { WikiLinkForm };
