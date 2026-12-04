"use client";

import { Play as PlayIcon } from "@phosphor-icons/react/ssr";
import * as React from "react";
import { Button } from "../../../action/button";
import { cn } from "../../../cn";
import type { WikiVideo } from "../model/types";
import { parseYouTube } from "../model/youtube";

function playerUrl(video: WikiVideo) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (video.start) params.set("start", String(video.start));
  return `https://www.youtube-nocookie.com/embed/${video.id}?${params}`;
}

function WikiVideoPlayer({ video, title = "YouTube video" }: { video: WikiVideo; title?: string }) {
  const [playing, setPlaying] = React.useState(false);
  return (
    <div
      data-slot="wiki-video"
      className="relative aspect-video w-full overflow-hidden rounded-md bg-muted"
    >
      {playing ? (
        <iframe
          src={playerUrl(video)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          aria-label={`Play: ${title}`}
          onClick={() => setPlaying(true)}
          className="group/poster absolute inset-0 locus-focus-ring-inset"
        >
          <img
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
          <span
            aria-hidden
            className={cn(
              "absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-pill bg-background/90 text-foreground ring-1 ring-foreground/10 transition-[scale] duration-150 ease-locus-out group-active/poster:scale-[0.97]",
              `[@media(hover:hover)_and_(pointer:fine)]:group-hover/poster:bg-background`
            )}
          >
            <PlayIcon weight="fill" className="size-5" />
          </span>
        </button>
      )}
    </div>
  );
}

function WikiVideoPrompt({ onEmbed }: { onEmbed: (video: WikiVideo) => void }) {
  const [link, setLink] = React.useState("");
  const [invalid, setInvalid] = React.useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const video = parseYouTube(link);
        if (video) onEmbed(video);
        else setInvalid(true);
      }}
      className="relative flex items-center gap-2.5 rounded-md bg-muted py-2 pr-2 pl-3.5"
    >
      <PlayIcon weight="fill" aria-hidden className="size-3 text-muted-foreground" />
      <input
        value={link}
        onChange={(event) => {
          setLink(event.target.value);
          setInvalid(false);
        }}
        placeholder="Paste a YouTube link, then Enter"
        aria-label="YouTube link"
        aria-invalid={invalid || undefined}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-faint"
      />
      <Button type="submit" size="xs" variant="outline" disabled={!link.trim()}>
        Embed
      </Button>
      {invalid ? (
        <span role="alert" className="absolute top-full left-3.5 mt-1 text-xs text-destructive">
          That isn't a YouTube link.
        </span>
      ) : null}
    </form>
  );
}

export { WikiVideoPlayer, WikiVideoPrompt };
