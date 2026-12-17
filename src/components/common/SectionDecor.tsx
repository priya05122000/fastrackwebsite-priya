import Image from "next/image";

/**
 * Faint stainless-steel photos (cut out on a transparent background) for the empty sides of a narrowed
 * section: stacked tubes, a bundle of upright tubes and two gear washers. Shown at low opacity so they read
 * as a watermark behind the content. Purely visual: hidden from assistive tech and below the `xl`
 * breakpoint, where there is no spare space. The parent <Section> must be `relative` (Section already is).
 */
/** Switch the decorations on or off for every section at once. */
const SHOW_SECTION_DECOR = true;

type Mark = "stack" | "bundle" | "gears";

const ART: Record<Mark, { src: string; width: number; height: number; basePx: number }> = {
  stack: { src: "/decor/pipes-stack.webp", width: 900, height: 600, basePx: 320 },
  bundle: { src: "/decor/pipes-bundle.webp", width: 900, height: 920, basePx: 256 },
  gears: { src: "/decor/gears.webp", width: 900, height: 795, basePx: 256 },
};

function Art({ mark, tilt = 0, large = false, scale = 1 }: { mark: Mark; tilt?: number; large?: boolean; scale?: number }) {
  const { src, width, height, basePx } = ART[mark];
  const px = Math.round(basePx * (large ? 1.7 : scale));
  return <Image src={src} alt="" width={width} height={height} className="h-auto opacity-[0.14]" style={{ width: px, transform: tilt ? `rotate(${tilt}deg)` : undefined }} />;
}

export default function SectionDecor({
  side = "both",
  left = "gears",
  right = "bundle",
  tilt = 0,
  flush = false,
  bottom = false,
  top = false,
  large = false,
  scale = 1,
}: {
  side?: "left" | "right" | "both";
  left?: Mark;
  right?: Mark;
  /** Rotation in degrees. */
  tilt?: number;
  /** Sit right on the section's top (left) or bottom (right) edge instead of inset. */
  flush?: boolean;
  /** Put the left mark at the bottom of the section instead of the top. */
  bottom?: boolean;
  /** Put the right mark at the top of the section instead of the bottom. */
  top?: boolean;
  /** Show the marks much bigger. */
  large?: boolean;
  /** Size multiplier (1 = default). */
  scale?: number;
}) {
  if (!SHOW_SECTION_DECOR) return null;
  return (
    <>
      {side !== "right" && (
        <div aria-hidden className={`pointer-events-none absolute ${bottom ? (flush ? "bottom-0" : "bottom-12") : flush ? "top-0" : "top-12"} ${flush ? "left-0" : "left-4"} hidden xl:block`}>
          <Art mark={left} tilt={tilt} large={large} scale={scale} />
        </div>
      )}
      {side !== "left" && (
        <div aria-hidden className={`pointer-events-none absolute ${flush ? "right-0" : "right-4"} ${top ? (flush ? "top-0" : "top-12") : flush ? "bottom-0" : "bottom-12"} hidden xl:block`}>
          <Art mark={right} tilt={tilt} large={large} scale={scale} />
        </div>
      )}
    </>
  );
}
