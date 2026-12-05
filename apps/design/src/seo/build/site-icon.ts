import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BrushedRays } from "../../shell/logo/brushed-mark";
import { type BrushPalette, Paintbrush } from "../../shell/logo/paintbrush";

const readingPalette: BrushPalette = {
  ink: "#3b3025",
  ground: "#f4ecd8",
  paint: "#d8431b",
  hair: "#c99a5b",
};

function logoMarkup(palette: BrushPalette) {
  const logo = createElement(
    "svg",
    null,
    createElement(BrushedRays, { fill: palette.ink }),
    createElement(Paintbrush, { id: "icon", palette })
  );
  return renderToStaticMarkup(logo).replace(/^<svg>|<\/svg>$/g, "");
}

export function iconSvg(size: number) {
  const palette = readingPalette;
  const page = `<rect width="64" height="64" fill="${palette.ground}"/>`;
  const logo = `<g transform="translate(32 32) scale(1.72)">${logoMarkup(palette)}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${page}${logo}</svg>\n`;
}

export { readingPalette };
