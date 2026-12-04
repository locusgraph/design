import { describe, expect, it } from "vitest";
import { moveBlock, moveByStep } from "../core/operations";
import type { WikiBlock } from "../model/types";
import { outline, storeOf } from "./wiki-store";

const withToggle: WikiBlock[] = [
  { id: "x", type: "p", html: "X" },
  { id: "t", type: "toggle", html: "T", open: true },
  { id: "c", type: "p", html: "C", indent: 1 },
  { id: "y", type: "p", html: "Y" },
];

describe("moving wiki blocks", () => {
  it("keeps the target's own level when a block moves after a block with children", () => {
    const store = storeOf(withToggle);
    moveBlock(store, "x", "t", "after");
    expect(outline(store)).toEqual(["t:0", "c:1", "x:0", "y:0"]);
  });

  it("moves down past a whole subtree and can keep moving", () => {
    const store = storeOf(withToggle);
    moveByStep(store, "x", 1);
    expect(outline(store)).toEqual(["t:0", "c:1", "x:0", "y:0"]);
    moveByStep(store, "x", 1);
    expect(outline(store)).toEqual(["t:0", "c:1", "y:0", "x:0"]);
  });

  it("takes the target's level when dropped before a child", () => {
    const store = storeOf(withToggle);
    moveBlock(store, "y", "c", "before");
    expect(outline(store)).toEqual(["x:0", "t:0", "y:1", "c:1"]);
  });
});
