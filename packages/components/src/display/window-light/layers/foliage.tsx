"use client";

import { useMemo, useRef } from "react";
import { cn } from "../../../cn";
import type { DayLook } from "../daylight";
import { seededRandom, useAmbient } from "./ambient";
import type { Size } from "./blinds";

type Leaf = {
  x: number;
  y: number;
  turn: number;
  size: number;
  blur: number;
  alpha: number;
  curve: number;
};

function leafPath(curve: number) {
  const tip = 100 - curve;
  return `M0 0 H${tip} A${curve} ${curve} 0 0 1 100 ${curve} V100 H${curve} A${curve} ${curve} 0 0 1 0 ${tip} Z`;
}

const curves = [70, 80, 90, 100];

function growTrees(size: Size, random: () => number) {
  const anchors = [
    [0.95 * size.width - 20, 0.15 * size.height - 500],
    [0.75 * size.width - 14, 0.4 * size.height - 350],
  ];
  const reachX = 0.2 * size.width;
  const reachY = 0.4 * size.height;
  return anchors.flatMap(([anchorX = 0, anchorY = 0]) =>
    Array.from({ length: 150 }, (): Leaf => {
      const x = anchorX + random() * reachX * 2 - reachX;
      const depth = random() + 1;
      return {
        x,
        y: anchorY + random() * reachY * 2 - reachY + 0.4 * (x - anchorX),
        curve: curves[Math.floor(random() * 4)] ?? 70,
        size: 0.2 + 0.6 * depth,
        blur: 4 + 4 * depth,
        alpha: Math.max(0, 2 - 1.1 * depth),
        turn: 135 + random() * 180 - 90,
      };
    })
  );
}

function growFallers(size: Size, random: () => number) {
  return Array.from({ length: 30 }, (): Leaf => {
    const depth = random() + 1;
    return {
      x: random() * size.width * 0.25 + 0.8 * size.width,
      y: random() * size.height * 0.5,
      curve: curves[Math.floor(random() * 4)] ?? 70,
      size: 0.2 + 0.4 * depth,
      blur: 4 + 8 * depth,
      alpha: 0.8 * (2 - depth),
      turn: random() * 3,
    };
  });
}

const blurBuckets = [9, 10.5, 12];

function TreeLayer({ leaves, blur, size }: { leaves: Leaf[]; blur: number; size: Size }) {
  return (
    <svg
      viewBox={`0 0 ${size.width} ${size.height}`}
      className="absolute inset-0 size-full overflow-visible"
      style={{ filter: `blur(${blur}px)` }}
    >
      {leaves.map((leaf) => (
        <path
          key={`${leaf.x}-${leaf.y}`}
          d={leafPath(leaf.curve)}
          fill="currentColor"
          opacity={leaf.alpha}
          transform={`translate(${leaf.x + 50} ${leaf.y + 50}) scale(${leaf.size}) rotate(${leaf.turn}) translate(-50 -50)`}
        />
      ))}
    </svg>
  );
}

function FallingLeaf({ leaf, height }: { leaf: Leaf; height: number }) {
  const shape = useRef<SVGSVGElement>(null);
  const fall = useMemo<Keyframe[]>(
    () => [
      { opacity: 0, transform: "translate(0, 0) scale(1) rotate(0deg)" },
      {
        opacity: 0.8,
        transform: `translate(-50px, ${0.2 * height}px) scale(1) rotate(45deg)`,
        offset: 0.2,
      },
      {
        opacity: 0.8,
        transform: `translate(50px, ${0.4 * height}px) scale(1) rotate(-45deg)`,
        offset: 0.4,
      },
      { opacity: 0.8, transform: `translate(0, ${height}px) scale(1.2) rotate(180deg)` },
    ],
    [height]
  );
  const timing = useMemo<KeyframeAnimationOptions>(
    () => ({
      duration: 3000 + leaf.turn * 1000,
      delay: (leaf.x * 7 + leaf.y) % 3000,
      iterations: Number.POSITIVE_INFINITY,
      easing: "ease-in-out",
    }),
    [leaf]
  );
  useAmbient(shape, fall, timing);
  return (
    <div className="absolute size-[100px]" style={{ left: leaf.x, top: leaf.y, scale: leaf.size }}>
      <svg
        ref={shape}
        viewBox="0 0 100 100"
        className="size-full overflow-visible"
        style={{ opacity: 0, filter: `blur(${leaf.blur}px)` }}
      >
        <path d={leafPath(leaf.curve)} fill="currentColor" />
      </svg>
    </div>
  );
}

function Foliage({ look, size, moving }: { look: DayLook; size: Size; moving: boolean }) {
  const { trees, fallers } = useMemo(() => {
    const random = seededRandom(Math.round(size.width) * 31 + Math.round(size.height));
    return { trees: growTrees(size, random), fallers: growFallers(size, random) };
  }, [size]);
  const leafy = Math.min(1, Math.max(0, (look.open - 0.45) / 0.3));
  return (
    <div className="absolute inset-0" style={{ color: look.shade }}>
      {fallers.map((leaf) => (
        <FallingLeaf key={`${leaf.x}-${leaf.y}`} leaf={leaf} height={size.height} />
      ))}
      <div
        className={cn(
          "absolute inset-0",
          !moving &&
            (leafy > 0
              ? "transition-opacity duration-1000 ease-locus-out"
              : "transition-opacity duration-500 ease-locus-out")
        )}
        style={{ opacity: leafy }}
      >
        {blurBuckets.map((blur, index) => (
          <TreeLayer
            key={blur}
            blur={blur}
            size={size}
            leaves={trees.filter(
              (leaf) => Math.min(2, Math.floor((leaf.blur - 8) / 1.34)) === index
            )}
          />
        ))}
      </div>
    </div>
  );
}

export { Foliage };
