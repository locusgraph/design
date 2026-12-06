type Rgb = [number, number, number];

type LivePalette = {
  surface: Rgb;
  foreground: Rgb;
  muted: Rgb;
  faint: Rgb;
  border: Rgb;
  good: Rgb;
  bad: Rgb;
  labelFont: string;
  readoutFont: string;
  resolve: (color: string) => Rgb;
};

const fallbackRgb: Rgb = [128, 128, 128];

function rgba([red, green, blue]: Rgb, alpha: number) {
  return `rgba(${red}, ${green}, ${blue}, ${Math.max(0, Math.min(1, alpha))})`;
}

function mixRgb(from: Rgb, to: Rgb, amount: number): Rgb {
  return [
    Math.round(from[0] + (to[0] - from[0]) * amount),
    Math.round(from[1] + (to[1] - from[1]) * amount),
    Math.round(from[2] + (to[2] - from[2]) * amount),
  ];
}

function createColorReader(host: HTMLElement) {
  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden";
  probe.setAttribute("aria-hidden", "true");
  host.appendChild(probe);
  const pixel = document.createElement("canvas");
  pixel.width = 1;
  pixel.height = 1;
  const pixelContext = pixel.getContext("2d", { willReadFrequently: true });
  const cache = new Map<string, Rgb>();
  const read = (color: string): Rgb => {
    const known = cache.get(color);
    if (known) return known;
    probe.style.color = "";
    probe.style.color = color;
    const computed = getComputedStyle(probe).color;
    if (!pixelContext) return fallbackRgb;
    pixelContext.clearRect(0, 0, 1, 1);
    pixelContext.fillStyle = computed;
    pixelContext.fillRect(0, 0, 1, 1);
    const [red = 128, green = 128, blue = 128] = pixelContext.getImageData(0, 0, 1, 1).data;
    const rgb: Rgb = [red, green, blue];
    cache.set(color, rgb);
    return rgb;
  };
  return { read, forget: () => cache.clear(), dispose: () => probe.remove() };
}

function monoFamily(host: HTMLElement) {
  const styles = getComputedStyle(host);
  const family =
    styles.getPropertyValue("--font-mono").trim() ||
    styles.getPropertyValue("--locus-font-ibm-plex-mono").trim();
  return family || "ui-monospace, monospace";
}

function readPalette(host: HTMLElement, read: (color: string) => Rgb): LivePalette {
  const mono = monoFamily(host);
  return {
    surface: read("var(--card, var(--locus-surface))"),
    foreground: read("var(--foreground, var(--locus-foreground))"),
    muted: read("var(--muted-foreground, var(--locus-muted-foreground))"),
    faint: read("var(--locus-faint)"),
    border: read("var(--border, var(--locus-border))"),
    good: read("var(--locus-good)"),
    bad: read("var(--destructive, var(--locus-destructive))"),
    labelFont: `400 10.5px ${mono}`,
    readoutFont: `500 11.5px ${mono}`,
    resolve: read,
  };
}

export type { LivePalette, Rgb };
export { createColorReader, mixRgb, readPalette, rgba };
