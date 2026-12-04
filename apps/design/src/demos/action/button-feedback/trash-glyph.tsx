export function TrashGlyph() {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={24}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="trash-glyph"
    >
      <rect
        className="trash-paper"
        x="108"
        y="76"
        width="40"
        height="48"
        rx="6"
        fill="currentColor"
        stroke="none"
      />
      <path className="trash-body" d="M200 60v148a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V60" />
      <path className="trash-lines" d="M104 104v64M152 104v64" />
      <g className="trash-lid">
        <path d="M40 60h176" />
        <path d="M96 60V44a16 16 0 0 1 16-16h32a16 16 0 0 1 16 16v16" />
      </g>
    </svg>
  );
}
