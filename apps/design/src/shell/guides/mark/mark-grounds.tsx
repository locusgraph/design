import { LocusGraphMark, LocusGraphMotion } from "@locusgraph/brand";
import { Button } from "@locusgraph/components";
import { DownloadSimple as DownloadIcon } from "@phosphor-icons/react/ssr";
import { useRef } from "react";
import { type MarkGround, markGrounds } from "./mark-data";

const markSizes = [16, 20, 28, 40];

function svgFile(svg: SVGSVGElement, ink: string) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", "512");
  copy.setAttribute("height", "459");
  copy.removeAttribute("class");
  copy.removeAttribute("aria-hidden");
  return copy.outerHTML.replaceAll("currentColor", ink);
}

function download(name: string, contents: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([contents], { type: "image/svg+xml" }));
  link.download = name;
  link.click();
  URL.revokeObjectURL(link.href);
}

function Ground({ ground }: { ground: MarkGround }) {
  const { background, ink, label } = markGrounds[ground];
  const mark = useRef<SVGSVGElement>(null);
  return (
    <figure className="flex flex-col">
      <div
        className="flex items-center justify-center gap-10 py-12"
        style={{ backgroundColor: background, color: ink }}
      >
        <LocusGraphMark ref={mark} className="h-18 w-auto" />
        <LocusGraphMotion state="loading" size={72} />
      </div>
      <figcaption className="flex items-center justify-between gap-3 border-t border-border pt-3">
        <span className="text-sm">
          {label}
          <span className="pl-2 font-mono text-2xs text-muted-foreground">{ink}</span>
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            if (mark.current) download(`locusgraph-mark-${ground}.svg`, svgFile(mark.current, ink));
          }}
        >
          <DownloadIcon weight="bold" aria-hidden data-icon-motion="lean-down" />
          SVG
        </Button>
      </figcaption>
    </figure>
  );
}

export function MarkGrounds() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <Ground ground="light" />
      <Ground ground="dark" />
    </div>
  );
}

export function MarkSizes() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-8 border-y border-border py-6">
        {markSizes.map((size) => (
          <span key={size} className="flex flex-col items-center gap-2">
            <LocusGraphMark style={{ width: size, height: size }} />
            <span className="font-mono text-2xs text-muted-foreground tabular-nums">{size}</span>
          </span>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        The rays read from 28 px. At 20 px and under they close up, so use the app icon there.
      </p>
    </div>
  );
}
