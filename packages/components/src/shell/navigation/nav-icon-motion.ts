type NavIconMotion = "grow" | "lift" | "rise" | "flip" | "open" | "tip" | "turn" | "none";

const navIconMotion: Record<NavIconMotion, string> = {
  grow: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-108",
  lift: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-translate-y-px [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-106",
  rise: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-translate-y-0.5",
  flip: "[@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-8 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-104",
  open: "origin-[30%_90%] [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-8",
  tip: "origin-[20%_90%] [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:-rotate-10 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:scale-104",
  turn: "duration-240 [@media(hover:hover)_and_(pointer:fine)]:group-hover/nav:rotate-45",
  none: "",
};

const navIconBase =
  "transition-[translate,rotate,scale,color] duration-200 ease-locus-out motion-reduce:translate-none! motion-reduce:rotate-none! motion-reduce:scale-none!";

const navRowPress =
  "transition-[width,height,padding,background-color,color,scale] duration-150 ease-locus-out active:scale-[0.97] motion-reduce:active:scale-100";

export { type NavIconMotion, navIconBase, navIconMotion, navRowPress };
