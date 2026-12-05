import { brushedRays } from "./brushed-rays";

export function BrushedRays({ fill = "currentColor" }: { fill?: string }) {
  return (
    <g data-slot="brushed-rays" transform="translate(-14.5 -13)" fill={fill}>
      {brushedRays.map((ray) => (
        <path key={ray} d={ray} />
      ))}
    </g>
  );
}
