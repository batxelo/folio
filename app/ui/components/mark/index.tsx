import { markProps } from "./mark.types";

const Mark = ({
  height = 48,
  fg = "var(--gray)",
  accent = "var(--ember)",
  knockout = "var(--ink)",
  animate = false,
  title = "batxelo",
}: markProps) => {
  const width = (height * 490) / 510;
  const X = (
    <>
      <rect x="377" y="290" width="48" height="164" />
      <rect x="319" y="348" width="164" height="48" />
    </>
  );
  return (
    <svg
      role="img"
      aria-label={title}
      width={width}
      height={height}
      viewBox="160 120 490 510"
    >
      <path
        fill={fg}
        d="M373 132 L419 132 L419 160 C419 195 395 220 360 255 L268 348 L622 348 L622 392 L466 514 C446 534 442 566 442 612 L386 616 C386 578 396 546 422 520 L548 398 L195 398 L195 351 L322 222 C355 190 373 168 373 132 Z"
      />
      <g
        className={animate ? "mark-x" : undefined}
        style={{ transformOrigin: "401px 372px", transform: "rotate(45deg)" }}
      >
        {/* knockout copy, same shape in the background color */}
        <g
          fill={knockout}
          stroke={knockout}
          strokeWidth="18"
          strokeLinejoin="round"
        >
          {X}
        </g>
        <g fill={accent}>{X}</g>
      </g>
    </svg>
  );
};

export default Mark;
