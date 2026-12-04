import type { WikiVideo } from "./types";

const videoIdPattern = /^[\w-]{11}$/;

function parseUrl(input: string) {
  try {
    return new URL(input.startsWith("http") ? input : `https://${input}`);
  } catch {
    return null;
  }
}

function videoIdFrom(url: URL) {
  const host = url.hostname.replace(/^(www\.|m\.|music\.)/, "");
  if (host === "youtu.be") return url.pathname.slice(1, 12);
  if (host !== "youtube.com" && host !== "youtube-nocookie.com") return null;
  if (url.pathname === "/watch") return url.searchParams.get("v");
  return url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/)?.[1] ?? null;
}

function startSecondsFrom(url: URL) {
  const time = url.searchParams.get("t") ?? url.searchParams.get("start");
  const parts = time?.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (!parts) return undefined;
  const seconds = Number(parts[1] ?? 0) * 3600 + Number(parts[2] ?? 0) * 60 + Number(parts[3] ?? 0);
  return seconds || undefined;
}

function parseYouTube(input: string): WikiVideo | null {
  const text = input.trim();
  if (videoIdPattern.test(text)) return { id: text };
  const url = parseUrl(text);
  if (!url) return null;
  const id = videoIdFrom(url);
  if (!id || !videoIdPattern.test(id)) return null;
  return { id, start: startSecondsFrom(url) };
}

function youTubeUrl(video: WikiVideo) {
  return `https://youtu.be/${video.id}${video.start ? `?t=${video.start}` : ""}`;
}

export { parseYouTube, youTubeUrl };
