import {
  bristleHairs,
  bristles,
  brushHandle,
  brushTip,
  ferrule,
  ferruleCrimps,
  handleGloss,
  paintDrops,
} from "./brush-paths";

type BrushPalette = { ink: string; ground: string; paint: string; hair: string };

const metal = ["#ececef", "#b6b6bc", "#6f6f76"];

function cutOut(ground: string) {
  return {
    stroke: ground,
    strokeWidth: 1.3,
    strokeLinejoin: "round",
    paintOrder: "stroke",
  } as const;
}

function line(color: string, width: number, opacity: number) {
  return {
    fill: "none",
    stroke: color,
    strokeWidth: width,
    strokeLinecap: "round",
    opacity,
  } as const;
}

function BrushGradients({ id, palette }: { id: string; palette: BrushPalette }) {
  return (
    <defs>
      <linearGradient
        id={`${id}-paint`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="0"
        x2="6.4"
        y2="0"
      >
        <stop offset="0" style={{ stopColor: palette.paint }} />
        <stop offset="0.6" style={{ stopColor: palette.paint }} />
        <stop offset="1" style={{ stopColor: palette.hair }} />
      </linearGradient>
      <linearGradient
        id={`${id}-metal`}
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-2"
        x2="0"
        y2="2"
      >
        {metal.map((color, index) => (
          <stop key={color} offset={index / (metal.length - 1)} style={{ stopColor: color }} />
        ))}
      </linearGradient>
    </defs>
  );
}

export function Paintbrush({ id, palette }: { id: string; palette: BrushPalette }) {
  const { x, y, angle } = brushTip;
  return (
    <g>
      <BrushGradients id={id} palette={palette} />
      {paintDrops.map((drop) => (
        <circle
          key={drop.cx}
          cx={drop.cx}
          cy={drop.cy}
          r={drop.r}
          style={{ fill: palette.paint }}
        />
      ))}
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <g className="locus-design-paintbrush">
          <path d={brushHandle} style={{ fill: palette.ink, ...cutOut(palette.ground) }} />
          <path d={handleGloss} style={line(palette.ground, 0.38, 0.4)} />
          <path d={ferrule} style={{ fill: `url(#${id}-metal)`, ...cutOut(palette.ground) }} />
          {ferruleCrimps.map((crimp) => (
            <path key={crimp} d={crimp} style={line("#4f4f55", 0.26, 0.7)} />
          ))}
          <path d={bristles} style={{ fill: `url(#${id}-paint)`, ...cutOut(palette.ground) }} />
          {bristleHairs.map((hair) => (
            <path key={hair} d={hair} style={line("#000000", 0.2, 0.22)} />
          ))}
        </g>
      </g>
    </g>
  );
}

export type { BrushPalette };
